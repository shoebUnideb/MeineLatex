# MeineLatex Documentation

Complete guide to installing, configuring, deploying, and using MeineLatex.

---

## Table of Contents

- [Installation](#installation)
- [Configuration](#configuration)
- [Production Deployment](#production-deployment)
- [Using MeineLatex](#using-meinelatex)
- [Template System](#template-system)
- [File Management](#file-management)
- [Version History](#version-history)
- [Git & GitHub Integration](#git--github-integration)
- [Collaboration](#collaboration)
- [Export Options](#export-options)
- [API Reference](#api-reference)
- [Troubleshooting](#troubleshooting)
- [Security](#security)

---

## Installation

### 1. Install Prerequisites

**Ubuntu/Debian:**

```bash
# Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# LaTeX
sudo apt-get install -y texlive-latex-base texlive-latex-extra texlive-fonts-recommended texlive-fonts-extra texlive-latex-recommended

# Optional: Pandoc (for Word/Markdown export)
sudo apt-get install -y pandoc

# Optional: Git (for version control features)
sudo apt-get install -y git
```

**macOS:**

```bash
brew install node
brew install --cask mactex
brew install pandoc git  # optional
```

**Windows:**

1. Install [Node.js](https://nodejs.org/)
2. Install [MiKTeX](https://miktex.org/download)
3. Optionally install [Pandoc](https://pandoc.org/installing.html) and [Git](https://git-scm.com/)

### 2. Clone and Install

```bash
git clone https://github.com/shoebUnideb/MeineLatex.git
cd MeineLatex
npm install
```

### 3. Start the Server

```bash
node server.js
```

You should see:

```
MeineLatex running on http://localhost:3000
Projects: /path/to/MeineLatex/projects
```

Open `http://localhost:3000` in your browser.

---

## Configuration

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3000` | Server port |

Example:

```bash
PORT=8080 node server.js
```

### Data Storage

MeineLatex stores all data locally in two directories:

| Directory | Contents |
|-----------|----------|
| `data/` | `users.json` (accounts), `projects-meta.json` (project metadata), `keys.json` (encryption key) |
| `projects/` | One subdirectory per project containing `.tex` files, images, compiled PDFs, and version history |

Both directories are created automatically on first run. Back them up regularly in production.

### Session Configuration

Sessions use a randomly generated secret and expire after 7 days. The session secret regenerates on every server restart, which logs out all users. For persistent sessions in production, set a fixed secret in the source or use a session store.

---

## Production Deployment

### PM2 Process Manager

PM2 keeps the app running and auto-restarts it on crash or reboot.

```bash
# Install PM2
npm install -g pm2

# Start the app
PORT=3002 pm2 start server.js --name meinelatex

# Save the process list (survives reboot)
pm2 save

# Generate startup script
pm2 startup
# Run the command it outputs
```

**Useful PM2 commands:**

```bash
pm2 status              # Check if app is running
pm2 logs meinelatex     # View logs
pm2 restart meinelatex  # Restart
pm2 stop meinelatex     # Stop
pm2 monit               # Live monitoring dashboard
```

### Nginx Reverse Proxy

Nginx sits in front of the Node.js app, handling SSL and static assets.

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    client_max_body_size 50M;

    location / {
        proxy_pass http://127.0.0.1:3002;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Enable the site:

```bash
sudo ln -s /etc/nginx/sites-available/meinelatex /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

The `proxy_set_header Upgrade` and `Connection "upgrade"` lines are required for WebSocket (real-time collaboration) to work.

### SSL with Let's Encrypt

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

Certbot automatically renews certificates. Verify with:

```bash
sudo certbot renew --dry-run
```

### Firewall

```bash
sudo ufw allow 22    # SSH
sudo ufw allow 80    # HTTP
sudo ufw allow 443   # HTTPS
sudo ufw enable
```

### Auto-Deploy with GitHub Actions

The repo includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) that deploys on every push to `master`.

**Setup:**

1. Add these secrets in your GitHub repo (Settings > Secrets > Actions):

   | Secret | Value |
   |--------|-------|
   | `SSH_HOST` | Your server's IP address |
   | `SSH_USERNAME` | `root` (or your deploy user) |
   | `SSH_PRIVATE_KEY` | Contents of your SSH private key |

2. Initialize git on your server:

   ```bash
   cd /home/meine-overleaf
   git init
   git remote add origin https://github.com/yourusername/MeineLatex.git
   git fetch origin
   git reset --hard origin/master
   ```

3. Every push to `master` will now automatically pull changes and restart the app.

---

## Using MeineLatex

### Creating an Account

1. Open MeineLatex in your browser
2. Click **Create Account** on the login page
3. Enter your name, email, and password (minimum 6 characters)
4. You'll be redirected to the dashboard

### Creating a Project

1. Click **New Project** on the dashboard
2. Choose **Blank Project** or select a template
3. Enter a project name
4. The editor opens with your new document

### The Editor

The editor has a split-pane layout:

- **Left pane** — Code editor with LaTeX syntax highlighting
- **Right pane** — Live PDF preview

**Toolbar features:**

| Button | Action |
|--------|--------|
| **Code / Visual** | Toggle between code and visual editing modes |
| **Recompile** | Compile the document and refresh the PDF |
| **Bold / Italic** | Insert LaTeX formatting commands |
| **Math symbols** | Insert common LaTeX math symbols |
| **Image** | Insert `\includegraphics` command |
| **Link** | Insert `\href` command |
| **Table** | Insert a table template |

**Keyboard shortcuts:**

| Shortcut | Action |
|----------|--------|
| `Ctrl+S` | Save and compile |
| `Ctrl+B` | Bold text |
| `Ctrl+I` | Italic text |

### Sharing a Project

1. Click **Share** in the editor toolbar
2. Copy the project link
3. Send it to your collaborator
4. They must have an account and join the project using the link

### Compiling

Click **Recompile** (or `Ctrl+S`) to compile. The PDF preview updates automatically. If there are errors, a modal shows the LaTeX error details.

### Downloading

- **PDF** — Click the download button next to the page counter in the PDF viewer
- **Source ZIP** — Use File > Download Source
- **Word/Markdown/HTML** — Use the export API endpoints (requires Pandoc on the server)

---

## Template System

MeineLatex includes 60+ professionally designed templates across 15+ categories:

| Category | Templates |
|----------|-----------|
| **Academic** | IEEE Conference, ACM Conference, Research Article, Elsevier Journal, APA Paper, Preprint |
| **Thesis & Dissertation** | Master's Thesis, PhD Dissertation, Bachelor's Thesis, Short Thesis |
| **CV & Resume** | Modern CV, Academic CV, Professional Resume, Minimal CV |
| **Cover Letter** | Professional, Academic, Modern |
| **Presentation** | Beamer Standard, Beamer Modern, Beamer Minimal, Poster |
| **Report** | Technical Report, Lab Report, Annual Report, Business Report |
| **Book** | Standard Book, Course Notes, Lecture Notes |
| **Homework** | Homework, Problem Set, Math Assignment |
| **Exam** | Exam Paper, Quiz, Worksheet |
| **Letter** | Formal Letter, Business Letter, Recommendation Letter |
| **And more** | Newsletters, Proposals, Posters, Cheat Sheets, etc. |

To create a project from a template:

1. Click **New Project** on the dashboard
2. Click **Choose Template**
3. Browse or search templates by category
4. Click the template card, then **Use Template**

---

## File Management

Each project supports multiple files and folders.

### File Sidebar

The left sidebar in the editor shows the project file tree. You can:

- **Create files** — Click `+` to add `.tex`, `.bib`, `.sty`, or other files
- **Create folders** — Organize files into directories
- **Upload files** — Drag and drop images (PNG, JPG, SVG, EPS) or other files
- **Rename** — Right-click a file and select rename
- **Delete** — Right-click a file and select delete

### Supported File Types

| Type | Extensions | Behavior |
|------|-----------|----------|
| **LaTeX** | `.tex`, `.bib`, `.sty`, `.cls`, `.bst`, `.dtx`, `.ins` | Editable in the code editor |
| **Images** | `.png`, `.jpg`, `.jpeg`, `.gif`, `.svg`, `.eps`, `.pdf` | Displayed in image viewer |
| **Text** | `.txt`, `.md`, `.cfg`, `.def` | Editable as plain text |
| **Other** | Any | Stored and downloadable |

### Search Across Files

Use the search feature to find text across all project files:

- **Case-sensitive search** — Toggle case sensitivity
- **Regex search** — Use regular expressions
- **Whole word** — Match whole words only
- Results show file, line number, and matching content

### File Size Limits

- Individual file upload: **10 MB**
- Up to **20 files** per upload batch
- Text content limit: **5 MB** per file

---

## Version History

MeineLatex automatically saves a snapshot of your project every time you compile.

### Viewing History

1. Click **History** in the editor toolbar
2. Browse the timeline of saved versions
3. Click any version to see its content

### Labeling Versions

Add a descriptive label to important versions (e.g., "Submitted to journal", "v2 draft") to find them easily later.

### Restoring a Version

Click **Restore** on any version to revert your project to that state. A new version is created with the restored content, so you never lose work.

### Limits

- Up to **1000 versions** per project
- Older versions are automatically pruned when the limit is reached

---

## Git & GitHub Integration

MeineLatex has built-in Git support for version control and GitHub synchronization.

### Initializing Git

1. Open your project in the editor
2. Go to the Git panel
3. Click **Initialize Git**

This creates a local Git repository inside your project with a proper `.gitignore` for LaTeX build files.

### Making Commits

1. Make changes to your document
2. Open the Git panel
3. Enter a commit message
4. Click **Commit**

### Viewing Git Log

The Git panel shows the last 50 commits with hash, message, author, and date.

### Connecting to GitHub

1. Go to **Settings** and add your GitHub Personal Access Token
   - The token is encrypted with AES-256-GCM before storage
2. Open your project's Git panel
3. Click **Link to GitHub**
4. Paste your GitHub repository URL
5. Use **Push** and **Pull** to sync

### Token Security

GitHub tokens are encrypted at rest using AES-256-GCM with a server-generated key stored in `data/keys.json`. Tokens are decrypted only when making Git operations and are never logged or exposed in error messages.

---

## Collaboration

### Real-Time Editing

When multiple users are in the same project:

- Changes appear instantly for all users via WebSocket
- The active users list shows who is currently editing
- Users see join/leave notifications

### Sharing Projects

- **By link** — Click Share in the editor and copy the project link
- **By project ID** — Share the UUID directly; collaborators use the Join Project feature on the dashboard

### Access Control

- The project **owner** can rename, archive, trash, and delete the project
- All **members** can edit files, compile, and view history
- Anyone with an account can join a project using its ID

---

## Export Options

### Download Source (ZIP)

Download all project files as a ZIP archive. Build artifacts (`.aux`, `.log`, `.pdf`, etc.) are excluded.

```
GET /api/projects/:id/download
```

### Export via Pandoc

If Pandoc is installed on the server, you can export to:

| Format | Endpoint |
|--------|----------|
| **Word (.docx)** | `GET /api/projects/:id/export/docx` |
| **Markdown (.md)** | `GET /api/projects/:id/export/md` |
| **HTML (.html)** | `GET /api/projects/:id/export/html` |

---

## API Reference

All endpoints require authentication (session cookie) except registration and login.

### Authentication

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| `POST` | `/api/auth/register` | `{name, email, password}` | Create account |
| `POST` | `/api/auth/login` | `{email, password}` | Sign in |
| `POST` | `/api/auth/logout` | — | Sign out |
| `GET` | `/api/auth/me` | — | Get current user |

### Projects

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| `POST` | `/api/projects` | `{name, content?}` | Create project |
| `GET` | `/api/user/projects` | — | List your projects |
| `GET` | `/api/projects/:id` | — | Get project content |
| `POST` | `/api/projects/:id/join` | — | Join a project |
| `POST` | `/api/projects/:id/rename` | `{name}` | Rename (owner only) |
| `POST` | `/api/projects/:id/copy` | — | Duplicate project |
| `POST` | `/api/projects/:id/archive` | — | Archive (owner only) |
| `POST` | `/api/projects/:id/trash` | — | Trash (owner only) |
| `POST` | `/api/projects/:id/restore` | — | Restore (owner only) |
| `DELETE` | `/api/projects/:id` | — | Permanently delete (owner only) |

### Files

| Method | Endpoint | Body/Query | Description |
|--------|----------|------------|-------------|
| `GET` | `/api/projects/:id/files` | — | List file tree |
| `GET` | `/api/projects/:id/file?path=` | — | Read file content |
| `PUT` | `/api/projects/:id/file` | `{filePath, content}` | Update file |
| `POST` | `/api/projects/:id/file` | `{name, folder?}` | Create file |
| `POST` | `/api/projects/:id/folder` | `{name, parent?}` | Create folder |
| `POST` | `/api/projects/:id/upload` | `multipart: files[], folder?` | Upload files |
| `DELETE` | `/api/projects/:id/file?path=` | — | Delete file/folder |
| `POST` | `/api/projects/:id/file/rename` | `{oldPath, newName}` | Rename file |
| `POST` | `/api/projects/:id/search` | `{query, caseSensitive?, regex?, wholeWord?}` | Search in files |

### Compilation & PDF

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/projects/:id/pdf` | Compile and download PDF |

### Version History

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| `GET` | `/api/projects/:id/history` | — | List versions |
| `GET` | `/api/projects/:id/history/:versionId?file=` | — | Get version content |
| `POST` | `/api/projects/:id/history/:versionId/label` | `{label}` | Label a version |
| `POST` | `/api/projects/:id/history/:versionId/restore` | — | Restore a version |

### Git

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| `POST` | `/api/projects/:id/git/init` | — | Initialize Git |
| `GET` | `/api/projects/:id/git/status` | — | Git status |
| `POST` | `/api/projects/:id/git/commit` | `{message}` | Commit changes |
| `GET` | `/api/projects/:id/git/log` | — | Commit history |

### GitHub

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| `POST` | `/api/settings/github-token` | `{token}` | Save GitHub token |
| `GET` | `/api/settings/github-token` | — | Check if token exists |
| `DELETE` | `/api/settings/github-token` | — | Remove token |
| `POST` | `/api/projects/:id/github/link` | `{repoUrl}` | Link to GitHub repo |
| `DELETE` | `/api/projects/:id/github/link` | — | Unlink from GitHub |
| `POST` | `/api/projects/:id/github/push` | — | Push to GitHub |
| `POST` | `/api/projects/:id/github/pull` | — | Pull from GitHub |

### Tags

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| `POST` | `/api/projects/:id/tag` | `{tag}` | Add tag |
| `POST` | `/api/projects/:id/untag` | `{tag}` | Remove tag |

### Export

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/projects/:id/download` | Download source as ZIP |
| `GET` | `/api/projects/:id/export/docx` | Export as Word |
| `GET` | `/api/projects/:id/export/md` | Export as Markdown |
| `GET` | `/api/projects/:id/export/html` | Export as HTML |

### WebSocket Events

Connect via Socket.IO to `ws://yourserver`.

| Event | Direction | Payload | Description |
|-------|-----------|---------|-------------|
| `join` | Client → Server | `{projectId}` | Join a project room |
| `content-change` | Bidirectional | `{projectId, filePath, content}` | Document changed |
| `compile` | Client → Server | `{projectId}` | Request compilation |
| `compilation-result` | Server → Client | `{success, error?}` | Compilation result |
| `compilation-complete` | Server → Room | — | Broadcast: PDF updated |
| `user-joined` | Server → Room | `{userId, username}` | User joined |
| `user-left` | Server → Room | `{userId, username}` | User left |
| `active-users` | Server → Client | `[{id, username}]` | Current users in project |

---

## Troubleshooting

### LaTeX Compilation Fails

1. **Check LaTeX is installed:** Run `latexmk --version` on your server
2. **Check packages:** Some templates require additional LaTeX packages. Install `texlive-latex-extra` and `texlive-fonts-extra`
3. **Check error details:** The compilation error modal shows the actual LaTeX errors
4. **Timeout:** Compilation times out after 60 seconds. Very large documents may need optimization

### WebSocket Connection Issues

1. **Behind Nginx:** Ensure the `Upgrade` and `Connection` headers are proxied (see the Nginx config above)
2. **Firewall:** Ensure the port is open
3. **HTTPS:** If using SSL, Socket.IO automatically upgrades to `wss://`

### Users Can't Connect

1. The server binds to `0.0.0.0` by default (all interfaces)
2. Check firewall rules: `sudo ufw status`
3. Verify the port is listening: `ss -tlnp | grep PORT`

### Session Loss on Restart

The session secret regenerates on every restart. To persist sessions:
- Use PM2 (keeps the process alive, so restarts are rare)
- For true persistence, configure a session store (Redis, database)

### Export Fails

Export requires Pandoc. Install it with:

```bash
sudo apt-get install -y pandoc    # Ubuntu/Debian
brew install pandoc                # macOS
```

### Git Operations Fail

1. Ensure Git is installed: `git --version`
2. For GitHub push/pull, ensure your Personal Access Token has `repo` scope
3. Token errors are sanitized to never expose credentials

---

## Security

### Password Storage

Passwords are hashed with `scrypt` (64-byte key, 16-byte random salt). Plain-text passwords are never stored.

### Session Management

- Sessions use cryptographically random secrets
- Cookies expire after 7 days
- All API endpoints (except auth) require an active session

### GitHub Token Encryption

GitHub tokens are encrypted with AES-256-GCM using a server-generated 256-bit key. The key is stored in `data/keys.json` — protect this file.

### Path Traversal Protection

All file operations use a `safePath()` function that:
- Normalizes paths and strips `..` sequences
- Verifies resolved paths are within the project directory
- Rejects any path that escapes the project root

### Input Validation

- Project IDs are validated against UUID format
- File names are restricted to alphanumeric characters, dots, hyphens, and underscores
- Text content has size limits (5 MB for files, 10 MB for JSON payloads)
- Commit messages are limited to 500 characters
- LaTeX compilation runs with `-no-shell-escape` to prevent command execution

### Recommendations for Production

- Run behind Nginx with HTTPS
- Use a non-root user for the Node.js process
- Keep `data/` and `projects/` backed up and outside the web root
- Rotate the encryption key in `data/keys.json` periodically
- Set up firewall rules to only expose ports 22, 80, and 443
