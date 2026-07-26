/*
 * build-pages.mjs — Cloudflare Pages build step.
 * Copies just the self-contained STEP *.html tools into dist/ and writes a
 * static index.html linking to them, so only those get published — not the
 * sibling pipeline/, samples/, STEPS/, translator.js, etc. (unused by the
 * tools, some of it real exam-content working files that shouldn't be public).
 *
 *   node build-pages.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(root, 'dist');

const STEPS = [
  { file: 'STEP 1 row data index.html', label: 'STEP 1 · Raw data → JSON' },
  { file: 'STEP 3 JSON row + solution mixer.html', label: 'STEP 3 · JSON row + solution mixer' },
  { file: 'STEP 4 en + hi final mixer.html', label: 'STEP 4 · English + Hindi final mixer' },
  { file: 'STEP N json mixer.html', label: 'STEP N · JSON mixer (manual merge)' },
];

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

for (const { file } of STEPS) {
  fs.copyFileSync(path.join(root, file), path.join(DIST, file));
  console.log('  copied', file);
}

const rows = STEPS.map(({ file, label }) =>
  `<li><a href="${encodeURIComponent(file)}" target="_blank" rel="noopener">${label}</a></li>`
).join('\n');

fs.writeFileSync(path.join(DIST, 'index.html'), `<!doctype html><meta charset="utf-8">
<title>Testly data processor v2 · STEP tools</title>
<style>body{font-family:system-ui,sans-serif;max-width:640px;margin:2rem auto;padding:0 1rem}
h1{font-size:1.1rem}ul{list-style:none;padding:0}li{padding:.35rem 0}
a{text-decoration:none;color:#0645ad}a:hover{text-decoration:underline}</style>
<h1>Testly data processor v2 &middot; STEP tools</h1>
<ul>
${rows}
</ul>
`);
console.log('  wrote index.html');
