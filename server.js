const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);
const fs = require('fs-extra');
const path = require('path');
const crypto = require('crypto');
const { v4: uuidv4 } = require('uuid');
const { execFile } = require('child_process');
const session = require('express-session');
const multer = require('multer');

const PORT = process.env.PORT || 3000;
const PROJECTS_DIR = path.join(__dirname, 'projects');
const DATA_DIR = path.join(__dirname, 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const PROJECTS_META_FILE = path.join(DATA_DIR, 'projects-meta.json');
const KEYS_FILE = path.join(DATA_DIR, 'keys.json');

fs.ensureDirSync(PROJECTS_DIR);
fs.ensureDirSync(DATA_DIR);

// ===== Data helpers =====

function loadUsers() {
  if (!fs.existsSync(USERS_FILE)) return [];
  return JSON.parse(fs.readFileSync(USERS_FILE, 'utf8'));
}
function saveUsers(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}
function loadProjectsMeta() {
  if (!fs.existsSync(PROJECTS_META_FILE)) return [];
  return JSON.parse(fs.readFileSync(PROJECTS_META_FILE, 'utf8'));
}
function saveProjectsMeta(meta) {
  fs.writeFileSync(PROJECTS_META_FILE, JSON.stringify(meta, null, 2));
}

// ===== Password hashing =====

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return salt + ':' + hash;
}
function verifyPassword(password, stored) {
  const [salt, hash] = stored.split(':');
  const test = crypto.scryptSync(password, salt, 64).toString('hex');
  return hash === test;
}

// ===== Validation =====

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function isValidProjectId(id) {
  return typeof id === 'string' && UUID_RE.test(id);
}

// ===== Path safety =====

function safePath(projectDir, filePath) {
  if (!filePath || typeof filePath !== 'string') return null;
  const normalized = path.normalize(filePath).replace(/^(\.\.[\/\\])+/, '');
  if (normalized.includes('..')) return null;
  const resolved = path.resolve(projectDir, normalized);
  if (!resolved.startsWith(projectDir + path.sep) && resolved !== projectDir) return null;
  return resolved;
}

const TEXT_EXTS = ['.tex', '.bib', '.sty', '.cls', '.txt', '.md', '.bst', '.cfg', '.def', '.dtx', '.ins', '.ltx', '.fd', '.tikz', '.pgf', '.bbx', '.cbx', '.lbx'];
const SKIP_EXTS = /\.(aux|bbl|blg|fdb_latexmk|fls|log|out|synctex\.gz|toc|lof|lot|nav|snm|vrb|pdf)$/;

function buildFileTree(dir, basePath) {
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch (e) { return []; }
  const result = [];
  for (const entry of entries) {
    if (entry.name === '.git' || entry.name === '.gitignore' || entry.name === '.history') continue;
    if (SKIP_EXTS.test(entry.name)) continue;
    const relativePath = basePath ? basePath + '/' + entry.name : entry.name;
    if (entry.isDirectory()) {
      result.push({ name: entry.name, path: relativePath, type: 'folder', children: buildFileTree(path.join(dir, entry.name), relativePath) });
    } else {
      const ext = path.extname(entry.name).toLowerCase();
      const isImage = ['.png', '.jpg', '.jpeg', '.gif', '.svg', '.bmp', '.webp', '.eps', '.pdf'].includes(ext);
      result.push({ name: entry.name, path: relativePath, type: 'file', fileType: isImage ? 'image' : (TEXT_EXTS.includes(ext) ? 'text' : 'binary') });
    }
  }
  result.sort((a, b) => {
    if (a.type !== b.type) return a.type === 'folder' ? -1 : 1;
    return a.name.localeCompare(b.name);
  });
  return result;
}

// ===== Version History =====

function getHistoryDir(projectDir) {
  const dir = path.join(projectDir, '.history');
  fs.ensureDirSync(dir);
  return dir;
}

function loadVersions(projectDir) {
  const file = path.join(getHistoryDir(projectDir), 'versions.json');
  if (!fs.existsSync(file)) return [];
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { return []; }
}

function saveVersionsMeta(projectDir, versions) {
  const file = path.join(getHistoryDir(projectDir), 'versions.json');
  fs.writeFileSync(file, JSON.stringify(versions, null, 2));
}

function saveVersion(projectDir, userId, userName, changedFiles) {
  const versions = loadVersions(projectDir);
  const versionId = Date.now().toString(36) + '-' + crypto.randomBytes(4).toString('hex');
  const versionDir = path.join(getHistoryDir(projectDir), versionId);
  fs.ensureDirSync(versionDir);

  const filesToSnapshot = changedFiles && changedFiles.length > 0
    ? changedFiles
    : getAllTextFiles(projectDir);

  for (const relPath of filesToSnapshot) {
    const src = path.join(projectDir, relPath);
    if (fs.existsSync(src)) {
      const dest = path.join(versionDir, relPath);
      fs.ensureDirSync(path.dirname(dest));
      fs.copyFileSync(src, dest);
    }
  }

  const entry = {
    id: versionId,
    timestamp: new Date().toISOString(),
    userId,
    userName,
    files: filesToSnapshot
  };
  versions.unshift(entry);
  if (versions.length > 1000) versions.length = 1000;
  saveVersionsMeta(projectDir, versions);
  return entry;
}

function getAllTextFiles(projectDir) {
  const files = [];
  function walk(dir, rel) {
    let entries;
    try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch (e) { return; }
    for (const e of entries) {
      if (e.name === '.git' || e.name === '.history' || e.name === '.gitignore') continue;
      if (SKIP_EXTS.test(e.name)) continue;
      const rp = rel ? rel + '/' + e.name : e.name;
      if (e.isDirectory()) { walk(path.join(dir, e.name), rp); }
      else if (TEXT_EXTS.includes(path.extname(e.name).toLowerCase())) { files.push(rp); }
    }
  }
  walk(projectDir, '');
  return files;
}

// ===== LaTeX compilation =====

function compileProject(projectDir, cb) {
  execFile('latexmk', [
    '-pdf',
    '-interaction=nonstopmode',
    '-no-shell-escape',
    'main.tex'
  ], { cwd: projectDir, timeout: 60000 }, cb);
}

// ===== Middleware =====

const sessionMiddleware = session({
  secret: crypto.randomBytes(32).toString('hex'),
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 7 * 24 * 60 * 60 * 1000 }
});

app.use(express.json({ limit: '10mb' }));
app.use(sessionMiddleware);

// Share session with socket.io
io.engine.use(sessionMiddleware);

function requireAuth(req, res, next) {
  if (req.session && req.session.userId) return next();
  res.status(401).json({ error: 'Not authenticated' });
}

// Serve static files but protect editor
app.use(express.static('public'));

// Redirect root to login or dashboard
app.get('/', (req, res) => {
  if (req.session && req.session.userId) {
    res.redirect('/dashboard.html');
  } else {
    res.redirect('/login.html');
  }
});

// Protect editor page
app.get('/editor.html', (req, res) => {
  if (req.session && req.session.userId) {
    res.sendFile(path.join(__dirname, 'public', 'editor.html'));
  } else {
    res.redirect('/login.html');
  }
});

// ===== Auth routes =====

app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'All fields are required' });
  }
  if (typeof name !== 'string' || name.length > 100) {
    return res.status(400).json({ error: 'Invalid name' });
  }
  if (typeof email !== 'string' || !email.includes('@') || email.length > 200) {
    return res.status(400).json({ error: 'Invalid email' });
  }
  if (typeof password !== 'string' || password.length < 6 || password.length > 200) {
    return res.status(400).json({ error: 'Password must be at least 6 characters' });
  }

  const users = loadUsers();
  if (users.find(u => u.email === email.toLowerCase())) {
    return res.status(400).json({ error: 'An account with this email already exists' });
  }

  const user = {
    id: uuidv4(),
    name: name.trim().slice(0, 100),
    email: email.toLowerCase().trim(),
    password: hashPassword(password),
    createdAt: new Date().toISOString()
  };
  users.push(user);
  saveUsers(users);

  req.session.userId = user.id;
  res.json({ success: true, user: { id: user.id, name: user.name, email: user.email } });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const users = loadUsers();
  const user = users.find(u => u.email === email.toLowerCase().trim());
  if (!user || !verifyPassword(password, user.password)) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  req.session.userId = user.id;
  res.json({ success: true, user: { id: user.id, name: user.name, email: user.email } });
});

app.post('/api/auth/logout', (req, res) => {
  req.session.destroy(() => {
    res.json({ success: true });
  });
});

app.get('/api/auth/me', (req, res) => {
  if (!req.session || !req.session.userId) {
    return res.json({ success: false });
  }
  const users = loadUsers();
  const user = users.find(u => u.id === req.session.userId);
  if (!user) {
    return res.json({ success: false });
  }
  res.json({ success: true, user: { id: user.id, name: user.name, email: user.email } });
});

// ===== Project routes =====

app.post('/api/projects', requireAuth, (req, res) => {
  try {
    const name = (req.body.name || 'Untitled Project').slice(0, 200);
    const projectId = uuidv4();
    const projectDir = path.join(PROJECTS_DIR, projectId);

    fs.ensureDirSync(projectDir);

    let initialContent;
    if (req.body.content && typeof req.body.content === 'string' && req.body.content.length < 5 * 1024 * 1024) {
      initialContent = req.body.content;
    } else {
      initialContent = `\\documentclass{article}
\\usepackage[utf8]{inputenc}
\\usepackage{amsmath}
\\usepackage{graphicx}
\\usepackage{xcolor}
\\usepackage{hyperref}

\\title{${name.replace(/[\\{}]/g, '')}}
\\author{Collaborative Team}
\\date{\\today}

\\begin{document}

\\maketitle

\\begin{abstract}
  This is a collaborative \\LaTeX{} document.
  Edit this document to get started with your project!
\\end{abstract}

\\section{Introduction}
Welcome to your new \\LaTeX{} document! This template includes some basic formatting
and structure to help you get started.

\\section{Features}
\\begin{itemize}
  \\item Real-time collaboration with multiple users
  \\item Live PDF preview
  \\item Built-in LaTeX compiler
  \\item Easy document sharing
\\end{itemize}

\\section{Mathematical Example}
The quadratic formula is given by:
\\begin{equation}
  x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}
\\end{equation}

\\section{Conclusion}
Happy typing!

\\end{document}`;
    }

    fs.writeFileSync(path.join(projectDir, 'main.tex'), initialContent);

    const meta = loadProjectsMeta();
    meta.push({
      id: projectId,
      name,
      ownerId: req.session.userId,
      members: [req.session.userId],
      createdAt: new Date().toISOString()
    });
    saveProjectsMeta(meta);

    console.log(`Created new project: ${projectId} by user ${req.session.userId}`);
    res.json({ success: true, projectId, content: initialContent });
  } catch (error) {
    console.error('Error creating project:', error);
    res.status(500).json({ success: false, error: 'Failed to create project' });
  }
});

app.get('/api/user/projects', requireAuth, (req, res) => {
  const meta = loadProjectsMeta();
  const userProjects = meta.filter(p => p.members.includes(req.session.userId));
  res.json({ success: true, projects: userProjects });
});

app.get('/api/projects/:id', requireAuth, (req, res) => {
  const projectId = req.params.id;
  if (!isValidProjectId(projectId)) {
    return res.status(400).json({ error: 'Invalid project ID' });
  }

  const meta = loadProjectsMeta();
  const project = meta.find(p => p.id === projectId);
  if (!project) {
    return res.status(404).json({ error: 'Project not found' });
  }
  if (!project.members.includes(req.session.userId)) {
    return res.status(403).json({ error: 'You do not have access to this project' });
  }

  const projectDir = path.join(PROJECTS_DIR, projectId);
  try {
    const content = fs.readFileSync(path.join(projectDir, 'main.tex'), 'utf8');
    res.json({ success: true, projectId, name: project.name, content, template: project.template || 'blank' });
  } catch (error) {
    console.error(`Error getting project ${projectId}:`, error);
    res.status(500).json({ error: 'Failed to read project' });
  }
});

app.post('/api/projects/:id/join', requireAuth, (req, res) => {
  const projectId = req.params.id;
  if (!isValidProjectId(projectId)) {
    return res.status(400).json({ error: 'Invalid project ID' });
  }

  const meta = loadProjectsMeta();
  const project = meta.find(p => p.id === projectId);
  if (!project) {
    return res.status(404).json({ error: 'Project not found. Check the ID and try again.' });
  }

  if (project.members.includes(req.session.userId)) {
    return res.json({ success: true, message: 'Already a member' });
  }

  project.members.push(req.session.userId);
  saveProjectsMeta(meta);
  res.json({ success: true });
});

// Rename a project
app.post('/api/projects/:id/rename', requireAuth, (req, res) => {
  const projectId = req.params.id;
  if (!isValidProjectId(projectId)) return res.status(400).json({ error: 'Invalid project ID' });
  const { name } = req.body;
  if (!name || typeof name !== 'string' || name.length > 200) return res.status(400).json({ error: 'Invalid name' });
  const meta = loadProjectsMeta();
  const project = meta.find(p => p.id === projectId);
  if (!project) return res.status(404).json({ error: 'Project not found' });
  if (project.ownerId !== req.session.userId) return res.status(403).json({ error: 'Only the owner can rename' });
  project.name = name.trim().slice(0, 200);
  saveProjectsMeta(meta);
  res.json({ success: true });
});

// Archive a project
app.post('/api/projects/:id/archive', requireAuth, (req, res) => {
  const projectId = req.params.id;
  if (!isValidProjectId(projectId)) return res.status(400).json({ error: 'Invalid project ID' });
  const meta = loadProjectsMeta();
  const project = meta.find(p => p.id === projectId);
  if (!project) return res.status(404).json({ error: 'Project not found' });
  if (project.ownerId !== req.session.userId) return res.status(403).json({ error: 'Only the owner can archive' });
  project.status = 'archived';
  saveProjectsMeta(meta);
  res.json({ success: true });
});

// Trash a project
app.post('/api/projects/:id/trash', requireAuth, (req, res) => {
  const projectId = req.params.id;
  if (!isValidProjectId(projectId)) return res.status(400).json({ error: 'Invalid project ID' });
  const meta = loadProjectsMeta();
  const project = meta.find(p => p.id === projectId);
  if (!project) return res.status(404).json({ error: 'Project not found' });
  if (project.ownerId !== req.session.userId) return res.status(403).json({ error: 'Only the owner can trash' });
  project.status = 'trashed';
  project.trashedAt = new Date().toISOString();
  saveProjectsMeta(meta);
  res.json({ success: true });
});

// Restore a project from archive or trash
app.post('/api/projects/:id/restore', requireAuth, (req, res) => {
  const projectId = req.params.id;
  if (!isValidProjectId(projectId)) return res.status(400).json({ error: 'Invalid project ID' });
  const meta = loadProjectsMeta();
  const project = meta.find(p => p.id === projectId);
  if (!project) return res.status(404).json({ error: 'Project not found' });
  if (project.ownerId !== req.session.userId) return res.status(403).json({ error: 'Only the owner can restore' });
  project.status = 'active';
  delete project.trashedAt;
  saveProjectsMeta(meta);
  res.json({ success: true });
});

// Permanently delete (only from trash)
app.delete('/api/projects/:id', requireAuth, (req, res) => {
  const projectId = req.params.id;
  if (!isValidProjectId(projectId)) {
    return res.status(400).json({ error: 'Invalid project ID' });
  }

  const meta = loadProjectsMeta();
  const idx = meta.findIndex(p => p.id === projectId);
  if (idx === -1) {
    return res.status(404).json({ error: 'Project not found' });
  }
  if (meta[idx].ownerId !== req.session.userId) {
    return res.status(403).json({ error: 'Only the project owner can delete it' });
  }

  meta.splice(idx, 1);
  saveProjectsMeta(meta);

  const projectDir = path.join(PROJECTS_DIR, projectId);
  fs.removeSync(projectDir);

  res.json({ success: true });
});

// Copy project
app.post('/api/projects/:id/copy', requireAuth, (req, res) => {
  const projectId = req.params.id;
  if (!isValidProjectId(projectId)) return res.status(400).json({ error: 'Invalid project ID' });
  const meta = loadProjectsMeta();
  const project = meta.find(p => p.id === projectId);
  if (!project) return res.status(404).json({ error: 'Project not found' });
  if (!project.members.includes(req.session.userId)) return res.status(403).json({ error: 'Access denied' });

  const newId = uuidv4();
  const srcDir = path.join(PROJECTS_DIR, projectId);
  const destDir = path.join(PROJECTS_DIR, newId);
  try {
    fs.copySync(srcDir, destDir);
    const histDir = path.join(destDir, '.history');
    if (fs.existsSync(histDir)) fs.removeSync(histDir);
    const gitDir = path.join(destDir, '.git');
    if (fs.existsSync(gitDir)) fs.removeSync(gitDir);
  } catch (e) {
    return res.status(500).json({ error: 'Failed to copy files' });
  }
  const newProject = {
    id: newId,
    name: (project.name || 'Untitled') + ' (Copy)',
    ownerId: req.session.userId,
    members: [req.session.userId],
    createdAt: new Date().toISOString(),
    template: project.template || 'blank',
    tags: []
  };
  meta.push(newProject);
  saveProjectsMeta(meta);
  res.json({ success: true, projectId: newId });
});

// Download source as zip
app.get('/api/projects/:id/download', requireAuth, (req, res) => {
  const projectId = req.params.id;
  if (!isValidProjectId(projectId)) return res.status(400).json({ error: 'Invalid project ID' });
  const meta = loadProjectsMeta();
  const project = meta.find(p => p.id === projectId);
  if (!project) return res.status(404).json({ error: 'Project not found' });
  if (!project.members.includes(req.session.userId)) return res.status(403).json({ error: 'Access denied' });

  const projectDir = path.join(PROJECTS_DIR, projectId);
  const archiver = require('archiver');
  const archive = archiver('zip', { zlib: { level: 9 } });

  res.setHeader('Content-Type', 'application/zip');
  res.setHeader('Content-Disposition', 'attachment; filename="' + (project.name || 'project').replace(/[^a-zA-Z0-9_-]/g, '_') + '.zip"');

  archive.pipe(res);
  archive.glob('**/*', {
    cwd: projectDir,
    ignore: ['.git/**', '.history/**', '*.aux', '*.bbl', '*.blg', '*.fdb_latexmk', '*.fls', '*.log', '*.out', '*.synctex.gz', '*.toc', '*.lof', '*.lot', '*.nav', '*.snm', '*.vrb']
  });
  archive.finalize();
});

// Export as Word/Markdown/HTML via pandoc
app.get('/api/projects/:id/export/:format', requireAuth, (req, res) => {
  const ctx = getProjectWithAccess(req, res);
  if (!ctx) return;
  const { projectDir, project } = ctx;
  const format = req.params.format;

  const formatMap = { docx: 'docx', md: 'markdown', html: 'html' };
  if (!formatMap[format]) {
    return res.status(400).json({ error: 'Unsupported format' });
  }

  const mainTex = path.join(projectDir, 'main.tex');
  if (!fs.existsSync(mainTex)) {
    return res.status(404).json({ error: 'main.tex not found' });
  }

  const outputName = (project.name || 'document').replace(/[^a-zA-Z0-9_-]/g, '_');
  const outputFile = path.join(projectDir, outputName + '.' + format);

  execFile('pandoc', [
    'main.tex', '-f', 'latex', '-t', formatMap[format],
    '-o', outputFile, '--standalone'
  ], { cwd: projectDir, timeout: 30000 }, (error) => {
    if (error) {
      return res.status(500).json({
        error: 'Export failed. Make sure pandoc is installed on the server.',
        details: error.message
      });
    }

    const mimeTypes = {
      docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      md: 'text/markdown',
      html: 'text/html'
    };

    res.setHeader('Content-Type', mimeTypes[format]);
    res.setHeader('Content-Disposition', 'attachment; filename="' + outputName + '.' + format + '"');
    const absPath = path.resolve(outputFile);
    res.sendFile(absPath, () => {
      try { fs.unlinkSync(absPath); } catch (e) {}
    });
  });
});

// Add/remove tags
app.post('/api/projects/:id/tag', requireAuth, (req, res) => {
  const projectId = req.params.id;
  if (!isValidProjectId(projectId)) return res.status(400).json({ error: 'Invalid project ID' });
  const { tag } = req.body;
  if (!tag || typeof tag !== 'string' || tag.length > 50) return res.status(400).json({ error: 'Invalid tag' });
  const meta = loadProjectsMeta();
  const project = meta.find(p => p.id === projectId);
  if (!project) return res.status(404).json({ error: 'Project not found' });
  if (!project.members.includes(req.session.userId)) return res.status(403).json({ error: 'Access denied' });
  if (!project.tags) project.tags = [];
  const clean = tag.trim().slice(0, 50);
  if (!project.tags.includes(clean)) project.tags.push(clean);
  saveProjectsMeta(meta);
  res.json({ success: true, tags: project.tags });
});

app.post('/api/projects/:id/untag', requireAuth, (req, res) => {
  const projectId = req.params.id;
  if (!isValidProjectId(projectId)) return res.status(400).json({ error: 'Invalid project ID' });
  const { tag } = req.body;
  const meta = loadProjectsMeta();
  const project = meta.find(p => p.id === projectId);
  if (!project) return res.status(404).json({ error: 'Project not found' });
  if (!project.members.includes(req.session.userId)) return res.status(403).json({ error: 'Access denied' });
  if (project.tags) project.tags = project.tags.filter(t => t !== tag);
  saveProjectsMeta(meta);
  res.json({ success: true, tags: project.tags || [] });
});

app.get('/api/projects/:id/pdf', requireAuth, (req, res) => {
  const projectId = req.params.id;
  if (!isValidProjectId(projectId)) {
    return res.status(400).json({ error: 'Invalid project ID' });
  }

  const meta = loadProjectsMeta();
  const project = meta.find(p => p.id === projectId);
  if (!project || !project.members.includes(req.session.userId)) {
    return res.status(403).json({ error: 'Access denied' });
  }

  const projectDir = path.join(PROJECTS_DIR, projectId);
  if (!fs.existsSync(projectDir)) {
    return res.status(404).json({ error: 'Project not found' });
  }

  compileProject(projectDir, (error, stdout, stderr) => {
    if (error && !fs.existsSync(path.join(projectDir, 'main.pdf'))) {
      return res.status(500).json({
        error: 'Compilation failed',
        details: 'LaTeX compilation encountered errors. Check your document syntax.'
      });
    }
    res.sendFile(path.join(projectDir, 'main.pdf'));
  });
});

// ===== Encryption key for GitHub tokens =====

function getEncryptionKey() {
  if (fs.existsSync(KEYS_FILE)) {
    const keys = JSON.parse(fs.readFileSync(KEYS_FILE, 'utf8'));
    return Buffer.from(keys.encryptionKey, 'hex');
  }
  const key = crypto.randomBytes(32);
  fs.writeFileSync(KEYS_FILE, JSON.stringify({ encryptionKey: key.toString('hex') }));
  return key;
}
const ENCRYPTION_KEY = getEncryptionKey();

function encryptToken(text) {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv('aes-256-gcm', ENCRYPTION_KEY, iv);
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  const tag = cipher.getAuthTag().toString('hex');
  return iv.toString('hex') + ':' + tag + ':' + encrypted;
}

function decryptToken(data) {
  const [ivHex, tagHex, encrypted] = data.split(':');
  const iv = Buffer.from(ivHex, 'hex');
  const tag = Buffer.from(tagHex, 'hex');
  const decipher = crypto.createDecipheriv('aes-256-gcm', ENCRYPTION_KEY, iv);
  decipher.setAuthTag(tag);
  let decrypted = decipher.update(encrypted, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  return decrypted;
}

// ===== Git helpers =====

const LATEX_GITIGNORE = `# LaTeX build files
*.aux
*.bbl
*.blg
*.fdb_latexmk
*.fls
*.log
*.out
*.synctex.gz
*.toc
*.lof
*.lot
*.nav
*.snm
*.vrb
*.pdf
`;

function execGit(args, cwd) {
  return new Promise((resolve, reject) => {
    execFile('git', args, {
      cwd,
      timeout: 30000,
      env: { ...process.env, GIT_TERMINAL_PROMPT: '0' }
    }, (error, stdout, stderr) => {
      if (error) reject(new Error(stderr || stdout || error.message));
      else resolve(stdout);
    });
  });
}

function sanitizeGitError(msg) {
  return msg.replace(/https:\/\/[^@\s]+@/g, 'https://***@');
}

function getProjectWithAccess(req, res) {
  const projectId = req.params.id;
  if (!isValidProjectId(projectId)) {
    res.status(400).json({ error: 'Invalid project ID' });
    return null;
  }
  const meta = loadProjectsMeta();
  const project = meta.find(p => p.id === projectId);
  if (!project) {
    res.status(404).json({ error: 'Project not found' });
    return null;
  }
  if (!project.members.includes(req.session.userId)) {
    res.status(403).json({ error: 'Access denied' });
    return null;
  }
  return { project, meta, projectDir: path.join(PROJECTS_DIR, projectId) };
}

// ===== Git routes =====

app.post('/api/projects/:id/git/init', requireAuth, async (req, res) => {
  const ctx = getProjectWithAccess(req, res);
  if (!ctx) return;
  const { projectDir } = ctx;
  try {
    await execGit(['--version'], __dirname);
  } catch (e) {
    return res.status(500).json({ error: 'Git is not installed on the server' });
  }
  try {
    if (fs.existsSync(path.join(projectDir, '.git'))) {
      return res.json({ success: true, message: 'Already initialized' });
    }
    await execGit(['init'], projectDir);
    fs.writeFileSync(path.join(projectDir, '.gitignore'), LATEX_GITIGNORE);
    const users = loadUsers();
    const user = users.find(u => u.id === req.session.userId);
    await execGit(['config', 'user.email', user.email], projectDir);
    await execGit(['config', 'user.name', user.name], projectDir);
    await execGit(['add', '.'], projectDir);
    await execGit(['commit', '-m', 'Initial commit'], projectDir);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: sanitizeGitError(error.message) });
  }
});

app.get('/api/projects/:id/git/status', requireAuth, async (req, res) => {
  const ctx = getProjectWithAccess(req, res);
  if (!ctx) return;
  const { projectDir, project } = ctx;
  if (!fs.existsSync(path.join(projectDir, '.git'))) {
    return res.json({ success: true, initialized: false });
  }
  try {
    const status = await execGit(['status', '--porcelain'], projectDir);
    const branch = (await execGit(['rev-parse', '--abbrev-ref', 'HEAD'], projectDir)).trim();
    const files = status.split('\n').filter(Boolean).map(line => ({
      status: line.substring(0, 2).trim(),
      file: line.substring(3)
    }));
    res.json({
      success: true, initialized: true, branch, files,
      hasChanges: files.length > 0,
      githubRepo: project.githubRepo || null
    });
  } catch (error) {
    res.status(500).json({ error: sanitizeGitError(error.message) });
  }
});

app.post('/api/projects/:id/git/commit', requireAuth, async (req, res) => {
  const ctx = getProjectWithAccess(req, res);
  if (!ctx) return;
  const { projectDir } = ctx;
  const { message } = req.body;
  if (!message || typeof message !== 'string' || message.length > 500) {
    return res.status(400).json({ error: 'Valid commit message required (max 500 chars)' });
  }
  if (!fs.existsSync(path.join(projectDir, '.git'))) {
    return res.status(400).json({ error: 'Git not initialized' });
  }
  try {
    const users = loadUsers();
    const user = users.find(u => u.id === req.session.userId);
    await execGit(['config', 'user.email', user.email], projectDir);
    await execGit(['config', 'user.name', user.name], projectDir);
    await execGit(['add', '.'], projectDir);
    const status = await execGit(['status', '--porcelain'], projectDir);
    if (!status.trim()) {
      return res.json({ success: true, message: 'Nothing to commit' });
    }
    await execGit(['commit', '-m', message], projectDir);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: sanitizeGitError(error.message) });
  }
});

app.get('/api/projects/:id/git/log', requireAuth, async (req, res) => {
  const ctx = getProjectWithAccess(req, res);
  if (!ctx) return;
  const { projectDir } = ctx;
  if (!fs.existsSync(path.join(projectDir, '.git'))) {
    return res.json({ success: true, initialized: false, commits: [] });
  }
  try {
    const log = await execGit(['log', '--pretty=format:%H|%h|%s|%an|%ae|%ai', '-50'], projectDir);
    const commits = log.split('\n').filter(Boolean).map(line => {
      const parts = line.split('|');
      return {
        hash: parts[0], shortHash: parts[1], message: parts[2],
        author: parts[3], email: parts[4], date: parts[5]
      };
    });
    res.json({ success: true, initialized: true, commits });
  } catch (error) {
    if (error.message.includes('does not have any commits')) {
      return res.json({ success: true, initialized: true, commits: [] });
    }
    res.status(500).json({ error: sanitizeGitError(error.message) });
  }
});

// ===== GitHub integration routes =====

app.post('/api/settings/github-token', requireAuth, (req, res) => {
  const { token } = req.body;
  if (!token || typeof token !== 'string' || token.length > 500) {
    return res.status(400).json({ error: 'Invalid token' });
  }
  const users = loadUsers();
  const user = users.find(u => u.id === req.session.userId);
  if (!user) return res.status(404).json({ error: 'User not found' });
  user.githubToken = encryptToken(token);
  saveUsers(users);
  res.json({ success: true });
});

app.get('/api/settings/github-token', requireAuth, (req, res) => {
  const users = loadUsers();
  const user = users.find(u => u.id === req.session.userId);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({ success: true, hasToken: !!user.githubToken });
});

app.delete('/api/settings/github-token', requireAuth, (req, res) => {
  const users = loadUsers();
  const user = users.find(u => u.id === req.session.userId);
  if (!user) return res.status(404).json({ error: 'User not found' });
  delete user.githubToken;
  saveUsers(users);
  res.json({ success: true });
});

app.post('/api/projects/:id/github/link', requireAuth, async (req, res) => {
  const ctx = getProjectWithAccess(req, res);
  if (!ctx) return;
  const { projectDir, project, meta } = ctx;
  const { repoUrl } = req.body;
  if (!repoUrl || typeof repoUrl !== 'string') {
    return res.status(400).json({ error: 'Repository URL required' });
  }
  const match = repoUrl.match(/github\.com[/:]([^/]+\/[^/.]+)/);
  if (!match) {
    return res.status(400).json({ error: 'Invalid GitHub repository URL' });
  }
  const repoPath = match[1];
  const users = loadUsers();
  const user = users.find(u => u.id === req.session.userId);
  if (!user || !user.githubToken) {
    return res.status(400).json({ error: 'GitHub token not configured' });
  }
  if (!fs.existsSync(path.join(projectDir, '.git'))) {
    return res.status(400).json({ error: 'Initialize Git first' });
  }
  try {
    const token = decryptToken(user.githubToken);
    const authUrl = 'https://' + token + '@github.com/' + repoPath + '.git';
    try { await execGit(['remote', 'remove', 'origin'], projectDir); } catch (e) {}
    await execGit(['remote', 'add', 'origin', authUrl], projectDir);
    project.githubRepo = repoPath;
    saveProjectsMeta(meta);
    res.json({ success: true, repoPath });
  } catch (error) {
    res.status(500).json({ error: sanitizeGitError(error.message) });
  }
});

app.delete('/api/projects/:id/github/link', requireAuth, async (req, res) => {
  const ctx = getProjectWithAccess(req, res);
  if (!ctx) return;
  const { projectDir, project, meta } = ctx;
  try {
    try { await execGit(['remote', 'remove', 'origin'], projectDir); } catch (e) {}
    delete project.githubRepo;
    saveProjectsMeta(meta);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: sanitizeGitError(error.message) });
  }
});

app.post('/api/projects/:id/github/push', requireAuth, async (req, res) => {
  const ctx = getProjectWithAccess(req, res);
  if (!ctx) return;
  const { projectDir, project } = ctx;
  if (!project.githubRepo) {
    return res.status(400).json({ error: 'Not linked to GitHub' });
  }
  const users = loadUsers();
  const user = users.find(u => u.id === req.session.userId);
  if (!user || !user.githubToken) {
    return res.status(400).json({ error: 'GitHub token not configured' });
  }
  try {
    const token = decryptToken(user.githubToken);
    const authUrl = 'https://' + token + '@github.com/' + project.githubRepo + '.git';
    try { await execGit(['remote', 'set-url', 'origin', authUrl], projectDir); } catch (e) {}
    const branch = (await execGit(['rev-parse', '--abbrev-ref', 'HEAD'], projectDir)).trim();
    await execGit(['push', '-u', 'origin', branch], projectDir);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: sanitizeGitError(error.message) });
  }
});

app.post('/api/projects/:id/github/pull', requireAuth, async (req, res) => {
  const ctx = getProjectWithAccess(req, res);
  if (!ctx) return;
  const { projectDir, project } = ctx;
  if (!project.githubRepo) {
    return res.status(400).json({ error: 'Not linked to GitHub' });
  }
  const users = loadUsers();
  const user = users.find(u => u.id === req.session.userId);
  if (!user || !user.githubToken) {
    return res.status(400).json({ error: 'GitHub token not configured' });
  }
  try {
    const token = decryptToken(user.githubToken);
    const authUrl = 'https://' + token + '@github.com/' + project.githubRepo + '.git';
    try { await execGit(['remote', 'set-url', 'origin', authUrl], projectDir); } catch (e) {}
    const branch = (await execGit(['rev-parse', '--abbrev-ref', 'HEAD'], projectDir)).trim();
    await execGit(['pull', 'origin', branch, '--allow-unrelated-histories'], projectDir);
    const mainTexPath = path.join(projectDir, 'main.tex');
    let content = null;
    if (fs.existsSync(mainTexPath)) {
      content = fs.readFileSync(mainTexPath, 'utf8');
      io.to(req.params.id).emit('content-change', { content });
    }
    res.json({ success: true, content });
  } catch (error) {
    res.status(500).json({ error: sanitizeGitError(error.message) });
  }
});

// ===== File Management Routes =====

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }
});

app.get('/api/projects/:id/files', requireAuth, (req, res) => {
  const ctx = getProjectWithAccess(req, res);
  if (!ctx) return;
  try {
    res.json({ success: true, files: buildFileTree(ctx.projectDir, '') });
  } catch (e) {
    res.status(500).json({ error: 'Failed to list files' });
  }
});

app.get('/api/projects/:id/file', requireAuth, (req, res) => {
  const ctx = getProjectWithAccess(req, res);
  if (!ctx) return;
  const filePath = req.query.path;
  const resolved = safePath(ctx.projectDir, filePath);
  if (!resolved) return res.status(400).json({ error: 'Invalid path' });
  if (!fs.existsSync(resolved)) return res.status(404).json({ error: 'File not found' });
  const ext = path.extname(filePath).toLowerCase();
  if (TEXT_EXTS.includes(ext)) {
    const content = fs.readFileSync(resolved, 'utf8');
    res.json({ success: true, content, type: 'text' });
  } else {
    res.sendFile(resolved);
  }
});

app.put('/api/projects/:id/file', requireAuth, (req, res) => {
  const ctx = getProjectWithAccess(req, res);
  if (!ctx) return;
  const { filePath, content } = req.body;
  if (!filePath || typeof content !== 'string') return res.status(400).json({ error: 'File path and content required' });
  const resolved = safePath(ctx.projectDir, filePath);
  if (!resolved) return res.status(400).json({ error: 'Invalid path' });
  try {
    fs.writeFileSync(resolved, content);
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: 'Failed to save file' });
  }
});

app.post('/api/projects/:id/file', requireAuth, (req, res) => {
  const ctx = getProjectWithAccess(req, res);
  if (!ctx) return;
  const { name, folder } = req.body;
  if (!name || typeof name !== 'string') return res.status(400).json({ error: 'File name required' });
  if (!/^[a-zA-Z0-9._\- ]+$/.test(name)) return res.status(400).json({ error: 'Invalid filename' });
  const dirPath = folder ? safePath(ctx.projectDir, folder) : ctx.projectDir;
  if (!dirPath) return res.status(400).json({ error: 'Invalid path' });
  const filePath = path.join(dirPath, name);
  if (!filePath.startsWith(ctx.projectDir)) return res.status(400).json({ error: 'Invalid path' });
  if (fs.existsSync(filePath)) return res.status(400).json({ error: 'File already exists' });
  fs.ensureDirSync(dirPath);
  const ext = path.extname(name).toLowerCase();
  let content = '';
  if (ext === '.tex') content = '% ' + name + '\n';
  else if (ext === '.bib') content = '% Bibliography\n';
  fs.writeFileSync(filePath, content);
  res.json({ success: true, path: folder ? folder + '/' + name : name });
});

app.post('/api/projects/:id/folder', requireAuth, (req, res) => {
  const ctx = getProjectWithAccess(req, res);
  if (!ctx) return;
  const { name, parent } = req.body;
  if (!name || typeof name !== 'string') return res.status(400).json({ error: 'Folder name required' });
  if (!/^[a-zA-Z0-9._\- ]+$/.test(name)) return res.status(400).json({ error: 'Invalid folder name' });
  const parentDir = parent ? safePath(ctx.projectDir, parent) : ctx.projectDir;
  if (!parentDir) return res.status(400).json({ error: 'Invalid path' });
  const folderPath = path.join(parentDir, name);
  if (!folderPath.startsWith(ctx.projectDir)) return res.status(400).json({ error: 'Invalid path' });
  if (fs.existsSync(folderPath)) return res.status(400).json({ error: 'Folder already exists' });
  fs.ensureDirSync(folderPath);
  res.json({ success: true, path: parent ? parent + '/' + name : name });
});

app.post('/api/projects/:id/upload', requireAuth, upload.array('files', 20), (req, res) => {
  const ctx = getProjectWithAccess(req, res);
  if (!ctx) return;
  const folder = req.body.folder || '';
  const dirPath = folder ? safePath(ctx.projectDir, folder) : ctx.projectDir;
  if (!dirPath) return res.status(400).json({ error: 'Invalid path' });
  if (!req.files || req.files.length === 0) return res.status(400).json({ error: 'No files uploaded' });
  fs.ensureDirSync(dirPath);
  const uploaded = [];
  for (const file of req.files) {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9._\- ]/g, '_');
    const filePath = path.join(dirPath, safeName);
    if (!filePath.startsWith(ctx.projectDir)) continue;
    fs.writeFileSync(filePath, file.buffer);
    uploaded.push(folder ? folder + '/' + safeName : safeName);
  }
  res.json({ success: true, files: uploaded });
});

app.delete('/api/projects/:id/file', requireAuth, (req, res) => {
  const ctx = getProjectWithAccess(req, res);
  if (!ctx) return;
  const filePath = req.query.path;
  const resolved = safePath(ctx.projectDir, filePath);
  if (!resolved) return res.status(400).json({ error: 'Invalid path' });
  if (resolved === ctx.projectDir) return res.status(400).json({ error: 'Cannot delete project root' });
  if (!fs.existsSync(resolved)) return res.status(404).json({ error: 'Not found' });
  fs.removeSync(resolved);
  res.json({ success: true });
});

app.post('/api/projects/:id/file/rename', requireAuth, (req, res) => {
  const ctx = getProjectWithAccess(req, res);
  if (!ctx) return;
  const { oldPath, newName } = req.body;
  if (!oldPath || !newName) return res.status(400).json({ error: 'Old path and new name required' });
  if (!/^[a-zA-Z0-9._\- ]+$/.test(newName)) return res.status(400).json({ error: 'Invalid name' });
  const resolved = safePath(ctx.projectDir, oldPath);
  if (!resolved) return res.status(400).json({ error: 'Invalid path' });
  if (!fs.existsSync(resolved)) return res.status(404).json({ error: 'Not found' });
  const newPath = path.join(path.dirname(resolved), newName);
  if (!newPath.startsWith(ctx.projectDir)) return res.status(400).json({ error: 'Invalid path' });
  if (fs.existsSync(newPath)) return res.status(400).json({ error: 'Name already taken' });
  fs.renameSync(resolved, newPath);
  const oldDir = path.dirname(oldPath);
  const newRelPath = oldDir && oldDir !== '.' ? oldDir + '/' + newName : newName;
  res.json({ success: true, newPath: newRelPath });
});

app.post('/api/projects/:id/search', requireAuth, (req, res) => {
  const ctx = getProjectWithAccess(req, res);
  if (!ctx) return;
  const { query, caseSensitive, regex, wholeWord } = req.body;
  if (!query || typeof query !== 'string') return res.status(400).json({ error: 'Query required' });
  const results = [];
  function searchDir(dir, rel) {
    let entries;
    try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch (e) { return; }
    for (const e of entries) {
      if (e.name === '.git' || e.name === '.history') continue;
      if (SKIP_EXTS.test(e.name)) continue;
      const rp = rel ? rel + '/' + e.name : e.name;
      if (e.isDirectory()) { searchDir(path.join(dir, e.name), rp); continue; }
      const ext = path.extname(e.name).toLowerCase();
      if (!TEXT_EXTS.includes(ext)) continue;
      try {
        const content = fs.readFileSync(path.join(dir, e.name), 'utf8');
        const lines = content.split('\n');
        lines.forEach((line, i) => {
          if (results.length >= 500) return;
          let match = false;
          if (regex) {
            try { match = new RegExp(query, caseSensitive ? '' : 'i').test(line); } catch (e) {}
          } else if (wholeWord) {
            const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            match = new RegExp('\\b' + escaped + '\\b', caseSensitive ? '' : 'i').test(line);
          } else {
            match = caseSensitive ? line.includes(query) : line.toLowerCase().includes(query.toLowerCase());
          }
          if (match) results.push({ file: rp, line: i + 1, content: line.trimEnd().substring(0, 300) });
        });
      } catch (e) {}
    }
  }
  searchDir(ctx.projectDir, '');
  res.json({ success: true, results });
});

app.get('/api/projects/:id/raw/*', requireAuth, (req, res) => {
  const ctx = getProjectWithAccess(req, res);
  if (!ctx) return;
  const filePath = req.params[0];
  const resolved = safePath(ctx.projectDir, filePath);
  if (!resolved || !fs.existsSync(resolved)) return res.status(404).json({ error: 'File not found' });
  res.sendFile(resolved);
});

// ===== Version History Routes =====

app.get('/api/projects/:id/history', requireAuth, (req, res) => {
  const ctx = getProjectWithAccess(req, res);
  if (!ctx) return;
  const versions = loadVersions(ctx.projectDir);
  res.json({ success: true, versions });
});

app.get('/api/projects/:id/history/:versionId', requireAuth, (req, res) => {
  const ctx = getProjectWithAccess(req, res);
  if (!ctx) return;
  const { versionId } = req.params;
  if (!/^[a-z0-9]+-[a-f0-9]+$/.test(versionId)) return res.status(400).json({ error: 'Invalid version ID' });
  const versions = loadVersions(ctx.projectDir);
  const version = versions.find(v => v.id === versionId);
  if (!version) return res.status(404).json({ error: 'Version not found' });
  const versionDir = path.join(getHistoryDir(ctx.projectDir), versionId);
  if (!fs.existsSync(versionDir)) return res.status(404).json({ error: 'Version data not found' });
  const filePath = req.query.file || version.files[0];
  const resolved = safePath(versionDir, filePath);
  if (!resolved || !fs.existsSync(resolved)) return res.status(404).json({ error: 'File not found in version' });
  const content = fs.readFileSync(resolved, 'utf8');
  res.json({ success: true, version, content, file: filePath });
});

app.post('/api/projects/:id/history/:versionId/label', requireAuth, (req, res) => {
  const ctx = getProjectWithAccess(req, res);
  if (!ctx) return;
  const { versionId } = req.params;
  const { label } = req.body;
  if (typeof label !== 'string' || label.length > 100) return res.status(400).json({ error: 'Invalid label' });
  const versions = loadVersions(ctx.projectDir);
  const version = versions.find(v => v.id === versionId);
  if (!version) return res.status(404).json({ error: 'Version not found' });
  version.label = label.trim() || undefined;
  saveVersionsMeta(ctx.projectDir, versions);
  res.json({ success: true });
});

app.post('/api/projects/:id/history/:versionId/restore', requireAuth, (req, res) => {
  const ctx = getProjectWithAccess(req, res);
  if (!ctx) return;
  const { versionId } = req.params;
  if (!/^[a-z0-9]+-[a-f0-9]+$/.test(versionId)) return res.status(400).json({ error: 'Invalid version ID' });
  const versions = loadVersions(ctx.projectDir);
  const version = versions.find(v => v.id === versionId);
  if (!version) return res.status(404).json({ error: 'Version not found' });
  const versionDir = path.join(getHistoryDir(ctx.projectDir), versionId);
  if (!fs.existsSync(versionDir)) return res.status(404).json({ error: 'Version data not found' });
  for (const filePath of version.files) {
    const src = path.join(versionDir, filePath);
    const dest = path.join(ctx.projectDir, filePath);
    if (fs.existsSync(src)) {
      fs.ensureDirSync(path.dirname(dest));
      fs.copyFileSync(src, dest);
    }
  }
  const users = loadUsers();
  const user = users.find(u => u.id === req.session.userId);
  saveVersion(ctx.projectDir, req.session.userId, user ? user.name : 'Unknown', version.files);
  const mainTex = path.join(ctx.projectDir, 'main.tex');
  let content = null;
  if (fs.existsSync(mainTex)) {
    content = fs.readFileSync(mainTex, 'utf8');
    io.to(req.params.id).emit('content-change', { filePath: 'main.tex', content });
  }
  res.json({ success: true, content });
});

// ===== Socket.io =====

const activeUsers = {};

io.on('connection', (socket) => {
  const sess = socket.request.session;
  if (!sess || !sess.userId) {
    socket.disconnect(true);
    return;
  }

  const userId = sess.userId;
  const users = loadUsers();
  const user = users.find(u => u.id === userId);
  if (!user) {
    socket.disconnect(true);
    return;
  }

  console.log('User connected:', user.name, '(' + socket.id + ')');

  socket.on('join', ({ projectId }) => {
    if (!isValidProjectId(projectId)) return;

    const meta = loadProjectsMeta();
    const project = meta.find(p => p.id === projectId);
    if (!project || !project.members.includes(userId)) return;

    socket.join(projectId);
    socket.projectId = projectId;
    socket.userId = userId;
    socket.username = user.name;

    if (!activeUsers[projectId]) {
      activeUsers[projectId] = [];
    }
    if (!activeUsers[projectId].find(u => u.id === socket.id)) {
      activeUsers[projectId].push({ id: socket.id, username: user.name });
    }

    socket.to(projectId).emit('user-joined', {
      userId: socket.id,
      username: user.name
    });

    socket.emit('active-users', activeUsers[projectId]);
  });

  socket.on('content-change', ({ projectId, filePath, content }) => {
    if (!isValidProjectId(projectId)) return;
    if (typeof content !== 'string' || content.length > 5 * 1024 * 1024) return;
    if (!filePath || typeof filePath !== 'string') filePath = 'main.tex';

    const projectDir = path.join(PROJECTS_DIR, projectId);
    const resolved = safePath(projectDir, filePath);
    if (resolved && fs.existsSync(projectDir)) {
      fs.writeFileSync(resolved, content);
    }
    socket.to(projectId).emit('content-change', { filePath, content });
  });

  socket.on('compile', ({ projectId }) => {
    if (!isValidProjectId(projectId)) return;

    const projectDir = path.join(PROJECTS_DIR, projectId);
    if (!fs.existsSync(projectDir)) {
      socket.emit('compilation-result', { success: false, error: 'Project not found' });
      return;
    }

    compileProject(projectDir, (error, stdout, stderr) => {
      if (error && !fs.existsSync(path.join(projectDir, 'main.pdf'))) {
        socket.emit('compilation-result', {
          success: false,
          error: 'LaTeX compilation encountered errors. Check your document syntax.'
        });
        return;
      }
      saveVersion(projectDir, userId, user.name, getAllTextFiles(projectDir));
      socket.emit('compilation-result', { success: true });
      io.to(projectId).emit('compilation-complete');
    });
  });

  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.username} (${socket.id})`);
    if (socket.projectId && activeUsers[socket.projectId]) {
      const idx = activeUsers[socket.projectId].findIndex(u => u.id === socket.id);
      if (idx !== -1) activeUsers[socket.projectId].splice(idx, 1);
      if (activeUsers[socket.projectId].length === 0) delete activeUsers[socket.projectId];

      socket.to(socket.projectId).emit('user-left', {
        userId: socket.id,
        username: socket.username
      });
    }
  });
});

http.listen(PORT, '0.0.0.0', () => {
  console.log(`\n  MeineLatex running on http://localhost:${PORT}`);
  console.log(`  Projects: ${PROJECTS_DIR}\n`);
});
