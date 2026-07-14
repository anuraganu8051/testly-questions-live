/*
 * server.mjs — minimal static file server for the app.
 * A server is required (rather than opening index.html via file://) because the
 * OCR web-worker and WASM fetches don't work from the file:// origin.
 *
 *   npm start           # http://localhost:5173
 *   PORT=8080 npm start
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), 'public');
const PORT = process.env.PORT || 5173;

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

const server = http.createServer((req, res) => {
  try {
    let urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (urlPath === '/') urlPath = '/index.html';
    const filePath = path.normalize(path.join(ROOT, urlPath));
    if (!filePath.startsWith(ROOT)) { res.writeHead(403); return res.end('Forbidden'); }
    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      res.writeHead(404); return res.end('Not found');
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
