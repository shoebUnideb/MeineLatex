# MeineLatex

A self-hosted collaborative LaTeX editor with real-time editing, live PDF preview, and full version control. No subscriptions, no data leaving your network.

<p align="center">
  <img src="screenshots/01-landing.png" width="700" alt="Landing Page"/>
</p>

## Features

- **Real-time collaboration** — Multiple users can edit the same document simultaneously with live cursor tracking
- **Live LaTeX compilation** — Integrated pdflatex compilation with instant PDF preview
- **60+ templates** — Academic papers, theses, CVs, presentations, reports, and more
- **User authentication** — Sign-in and registration with secure password hashing
- **Project dashboard** — Manage all your documents in one place
- **File uploads** — Upload images and additional .tex files to your projects
- **Share projects** — Copy a link to invite collaborators instantly
- **Downloadable PDFs** — Generate and download compiled PDFs
- **Self-hosted** — Runs on your own server, your data stays private

## Screenshots

<table>
  <tr>
    <td width="50%"><img src="screenshots/02-login.png" alt="Login"/><br/><b>Login & Registration</b></td>
    <td width="50%"><img src="screenshots/06-editor.png" alt="Editor"/><br/><b>Editor with PDF Preview</b></td>
  </tr>
  <tr>
    <td width="50%"><img src="screenshots/03-templates.png" alt="Templates"/><br/><b>60+ Templates</b></td>
    <td width="50%"><img src="screenshots/04-docs.png" alt="Documentation"/><br/><b>Documentation</b></td>
  </tr>
  <tr>
    <td width="50%"><img src="screenshots/05-changelog.png" alt="Changelog"/><br/><b>Changelog</b></td>
    <td width="50%"></td>
  </tr>
</table>

## Quick Start

### Prerequisites

- **Node.js** v14 or later
- **npm** (included with Node)
- **TeX Live** or **MiKTeX** (LaTeX distribution)

### Installation

```bash
git clone https://github.com/shoebUnideb/MeineLatex.git
cd MeineLatex
npm install
node server.js
```

The server starts on `http://localhost:3000` by default. Set the `PORT` environment variable to change it.

## Production Deployment

### Using PM2

```bash
npm install -g pm2
PORT=3002 pm2 start server.js --name meinelatex
pm2 save
```

### Nginx Reverse Proxy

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

### SSL with Certbot

```bash
sudo certbot --nginx -d yourdomain.com
```

## Tech Stack

- **Node.js + Express** — Backend server
- **Socket.IO** — Real-time WebSocket communication
- **CodeMirror** — Code editor with LaTeX syntax highlighting
- **diff-match-patch** — Efficient document synchronization
- **pdflatex** — LaTeX compilation

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Feel free to submit pull requests.
