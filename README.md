# MeineLatex

A self-hosted collaborative LaTeX editor with real-time editing, live PDF preview, version history, and GitHub integration. No subscriptions, no data leaving your network.

<p align="center">
  <img src="screenshots/01-landing.png" width="700" alt="Landing Page"/>
</p>

## Why MeineLatex?

Overleaf is great — until you hit the collaborator limit, lose access to your compile history, or worry about where your research data lives. MeineLatex gives you a full-featured LaTeX editor that you own and control, running on your own server.

- **No limits** — Unlimited projects, collaborators, and compile history
- **Private by design** — Your documents never leave your server
- **Free and open source** — No premium tiers, no paywalls

## Features

| Category | What you get |
|----------|-------------|
| **Editor** | Split-pane layout, code & visual modes, LaTeX syntax highlighting (CodeMirror), formatting toolbar, find & replace across files |
| **Collaboration** | Real-time multi-user editing via WebSocket, live cursor tracking, user presence indicators |
| **Compilation** | One-click PDF compilation with `latexmk`, inline error reporting, instant PDF preview, PDF download |
| **Templates** | 60+ built-in templates — academic papers (IEEE, ACM, Elsevier), theses, CVs, presentations, reports, posters, and more |
| **File Management** | Multi-file projects, folder structure, drag-and-drop upload (images, .bib, .sty), file rename/delete |
| **Version History** | Automatic snapshots on every compile, labeled versions, one-click restore, up to 1000 versions per project |
| **Git Integration** | Built-in Git init/commit/log, GitHub push/pull with encrypted token storage |
| **Project Management** | Dashboard with project cards, archive/trash/restore, copy projects, tag organization |
| **Export** | Download as ZIP, export to Word/Markdown/HTML via Pandoc |
| **Auth** | Email/password registration, session-based auth, scrypt password hashing |

## Screenshots

<table>
  <tr>
    <td width="50%"><img src="screenshots/02-login.png" alt="Login"/><br/><b>Login & Registration</b></td>
    <td width="50%"><img src="screenshots/06-editor.png" alt="Editor"/><br/><b>Editor with PDF Preview</b></td>
  </tr>
  <tr>
    <td width="50%"><img src="screenshots/03-templates.png" alt="Templates"/><br/><b>60+ Templates</b></td>
    <td width="50%"><img src="screenshots/04-docs.png" alt="Documentation"/><br/><b>Built-in Documentation</b></td>
  </tr>
  <tr>
    <td width="50%"><img src="screenshots/05-changelog.png" alt="Changelog"/><br/><b>Changelog</b></td>
    <td width="50%"></td>
  </tr>
</table>

## Quick Start

### Prerequisites

| Dependency | Version | Purpose |
|-----------|---------|---------|
| **Node.js** | v14+ | Runs the server |
| **npm** | Included with Node | Installs dependencies |
| **TeX Live** or **MiKTeX** | Latest | LaTeX compilation |
| **latexmk** | Included with TeX Live | Build utility |
| **Pandoc** *(optional)* | Latest | Word/Markdown/HTML export |
| **Git** *(optional)* | Latest | Version control & GitHub sync |

### Install & Run

```bash
git clone https://github.com/shoebUnideb/MeineLatex.git
cd MeineLatex
npm install
node server.js
```

Open `http://localhost:3000` in your browser. The port can be changed with the `PORT` environment variable:

```bash
PORT=8080 node server.js
```

## Production Deployment

For a full deployment guide (PM2, Nginx, SSL, firewall, auto-deploy), see [DOCS.md](DOCS.md).

**Quick version:**

```bash
# On your server
npm install -g pm2
PORT=3002 pm2 start server.js --name meinelatex
pm2 save
pm2 startup
```

## Project Structure

```
MeineLatex/
├── server.js            # Express + Socket.IO backend (single file)
├── public/              # Frontend pages
│   ├── landing.html     # Marketing/landing page
│   ├── login.html       # Authentication page
│   ├── dashboard.html   # Project management
│   ├── editor.html      # LaTeX editor with PDF preview
│   ├── templates.html   # Template gallery
│   ├── docs.html        # Built-in documentation
│   └── ...
├── projects/            # User project data (gitignored)
├── data/                # User accounts & metadata (gitignored)
└── .github/workflows/   # CI/CD auto-deploy
```

## Tech Stack

- **[Express](https://expressjs.com/)** — HTTP server and REST API
- **[Socket.IO](https://socket.io/)** — Real-time bidirectional communication
- **[CodeMirror](https://codemirror.net/)** — Browser-based code editor
- **[diff-match-patch](https://github.com/google/diff-match-patch)** — Efficient document diff/sync
- **[latexmk](https://ctan.org/pkg/latexmk)** — LaTeX build automation
- **[Multer](https://github.com/expressjs/multer)** — File upload handling

## API Overview

MeineLatex exposes a REST API for all operations. See [DOCS.md](DOCS.md#api-reference) for the complete reference.

| Endpoint | Description |
|----------|------------|
| `POST /api/auth/register` | Create account |
| `POST /api/auth/login` | Sign in |
| `POST /api/projects` | Create project |
| `GET /api/projects/:id/pdf` | Compile & get PDF |
| `POST /api/projects/:id/git/commit` | Git commit |
| `POST /api/projects/:id/github/push` | Push to GitHub |
| `GET /api/projects/:id/history` | Version history |

## Contributing

Contributions are welcome! Feel free to open issues and submit pull requests.

## License

This project is open source and available under the [MIT License](LICENSE).
