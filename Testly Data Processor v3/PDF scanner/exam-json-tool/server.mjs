/*
 * server.mjs — minimal static file server for the app.
 * A server is required (rather than opening index.html via file://) because the
 * OCR web-worker and WASM fetches don't work from the file:// origin.
 *
 *   npm start           # http://localhost:5173
 *   PORT=8080 npm start
 *
 * Also serves two sibling projects at sub-paths, so one server covers the whole
 * toolkit — this does not change PDF scanner's own behavior at "/":
 *   /data-processor-v2/  → ../../Testly data processor v2/Row data to pars data
 *   /quiz-maker-v2/       → ../../Testly Quiz question maker v2
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(HERE, 'public');
const PORT = process.env.PORT || 5173;

// Additional static roots mounted at a URL prefix, checked before falling back to ROOT.
const MOUNTS = [
  {
    prefix: '/data-processor-v2/',
    root: path.resolve(HERE, '..', '..', 'Testly data processor v2', 'Row data to pars data'),
  },
  {
    prefix: '/quiz-maker-v2/',
    root: path.resolve(HERE, '..', '..', 'Testly Quiz question maker v2'),
  },
];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.wasm': 'application/wasm',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.map': 'application/json',
  // .gz traineddata: served RAW (Tesseract.js gunzips it itself). Do NOT set
  // Content-Encoding: gzip or the browser double-decompresses.
  '.gz': 'application/octet-stream',
  '.traineddata': 'application/octet-stream',
};

// Directories with no index.html (e.g. the STEP-tools folder, which is a flat pile of
// standalone HTML files meant to be opened individually) get an auto-generated listing
// instead of a 404, so a bare mount URL is still browsable.
function renderDirectoryListing(dirAbsPath, displayPath) {
  const entries = fs.readdirSync(dirAbsPath, { withFileTypes: true })
    .filter((e) => !e.name.startsWith('.'))
    .sort((a, b) => a.name.localeCompare(b.name));
  const rows = entries.map((e) => {
    const isDir = e.isDirectory();
    const href = encodeURIComponent(e.name) + (isDir ? '/' : '');
    const label = e.name + (isDir ? '/' : '');
    return `<li><a href="${href}" target="_blank" rel="noopener">${label}</a></li>`;
  }).join('\n');
  return `<!doctype html><meta charset="utf-8"><title>Index of ${displayPath}</title>
<style>body{font-family:system-ui,sans-serif;max-width:640px;margin:2rem auto;padding:0 1rem}
h1{font-size:1rem;color:#555}ul{list-style:none;padding:0}li{padding:.25rem 0}
a{text-decoration:none;color:#0645ad}a:hover{text-decoration:underline}</style>
<h1>Index of ${displayPath}</h1>
<ul>${entries.length ? rows : '<li><em>(empty)</em></li>'}</ul>`;
}

const server = http.createServer((req, res) => {
  try {
    let urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname);

    let root = ROOT;
    let mountPrefix = '';
    const mount = MOUNTS.find((m) => urlPath.startsWith(m.prefix));
    if (mount) {
      root = mount.root;
      mountPrefix = mount.prefix;
      urlPath = '/' + urlPath.slice(mount.prefix.length);
    }

    let filePath = path.normalize(path.join(root, urlPath));
    if (!filePath.startsWith(root)) { res.writeHead(403); return res.end('Forbidden'); }
    if (!fs.existsSync(filePath)) { res.writeHead(404); return res.end('Not found'); }

    if (fs.statSync(filePath).isDirectory()) {
      const indexPath = path.join(filePath, 'index.html');
      if (fs.existsSync(indexPath)) {
        filePath = indexPath;
      } else {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
        return res.end(renderDirectoryListing(filePath, mountPrefix + urlPath.slice(1)));
      }
    }

    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache',
    });
    fs.createReadStream(filePath).pipe(res);
  } catch (e) {
    res.writeHead(500); res.end(String(e));
  }
});

// If the chosen port is busy, fall back to the next few ports automatically.
function listen(port, triesLeft) {
  server.listen(port, () => {
    console.log(`\n  Exam-JSON tool running:  http://localhost:${port}\n`);
    if (port !== Number(PORT)) console.log(`  (port ${PORT} was busy; using ${port})\n`);
  });
}
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE' && server._tries < 10) {
    const next = Number(server._basePort) + (++server._tries);
    console.log(`  port ${next - 1} busy, trying ${next}…`);
    setTimeout(() => server.listen(next), 150);
  } else {
    console.error('Server error:', err.message);
    process.exit(1);
  }
});
server._tries = 0;
server._basePort = PORT;
listen(Number(PORT));
