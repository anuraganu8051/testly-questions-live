/*
 * fetch-vendor.mjs — one-time setup.
 * Copies pdf.js + tesseract.js runtime files from node_modules into
 * public/vendor/, and downloads the OCR language data (English + Hindi) so the
 * whole app runs fully offline afterwards. Re-run to add more languages.
 *
 *   node scripts/fetch-vendor.mjs            # eng + hin (default)
 *   node scripts/fetch-vendor.mjs eng hin ben mar   # extra langs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const NM = path.join(root, 'node_modules');
const VENDOR = path.join(root, 'public', 'vendor');

const args = process.argv.slice(2);
const wantBest = args.includes('--best');
const langs = args.filter((a) => !a.startsWith('--'));
const langList = langs.length ? langs : ['eng', 'hin'];
// tesseract.js default model host (gzipped tessdata_fast, v4)
const TESSDATA_BASE = 'https://tessdata.projectnaptha.com/4.0.0';
// higher-accuracy models (tessdata_best) — served uncompressed, we gzip them
const TESSBEST_BASE = 'https://cdn.jsdelivr.net/gh/tesseract-ocr/tessdata_best@main';

function ensure(dir) { fs.mkdirSync(dir, { recursive: true }); }
function copy(from, to) {
  ensure(path.dirname(to));
  fs.copyFileSync(from, to);
  console.log('  copied', path.relative(root, to));
}

function copyTree(from, to) {
  ensure(to);
  for (const e of fs.readdirSync(from, { withFileTypes: true })) {
    const s = path.join(from, e.name), d = path.join(to, e.name);
    if (e.isDirectory()) copyTree(s, d);
    else fs.copyFileSync(s, d);
  }
  console.log('  copied tree', path.relative(root, to));
}

async function download(url, dest) {
  if (fs.existsSync(dest) && fs.statSync(dest).size > 0) {
    console.log('  exists ', path.relative(root, dest));
    return;
  }
  ensure(path.dirname(dest));
  process.stdout.write(`  fetch  ${url} ... `);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(dest, buf);
  console.log(`ok (${(buf.length / 1e6).toFixed(1)} MB)`);
}

console.log('Vendoring runtime libraries...');
// mupdf (WASM) — used to render PDF pages (sharper for OCR than pdf.js)
copy(path.join(NM, 'mupdf/dist/mupdf.js'), path.join(VENDOR, 'mupdf/mupdf.js'));
copy(path.join(NM, 'mupdf/dist/mupdf-wasm.js'), path.join(VENDOR, 'mupdf/mupdf-wasm.js'));
copy(path.join(NM, 'mupdf/dist/mupdf-wasm.wasm'), path.join(VENDOR, 'mupdf/mupdf-wasm.wasm'));
// tesseract.js
copy(path.join(NM, 'tesseract.js/dist/tesseract.esm.min.js'), path.join(VENDOR, 'tesseract/tesseract.esm.min.js'));
copy(path.join(NM, 'tesseract.js/dist/worker.min.js'), path.join(VENDOR, 'tesseract/worker.min.js'));
// tesseract core (wasm)
copyTree(path.join(NM, 'tesseract.js-core'), path.join(VENDOR, 'tesseract-core'));
// KaTeX — renders $...$ LaTeX spans as readable maths in the JSON/PDF checker
copy(path.join(NM, 'katex/dist/katex.mjs'), path.join(VENDOR, 'katex/katex.mjs'));
copy(path.join(NM, 'katex/dist/katex.min.css'), path.join(VENDOR, 'katex/katex.min.css'));
copyTree(path.join(NM, 'katex/dist/fonts'), path.join(VENDOR, 'katex/fonts'));

console.log(`\nDownloading OCR language data (fast): ${langList.join(', ')}`);
for (const l of langList) {
  await download(`${TESSDATA_BASE}/${l}.traineddata.gz`, path.join(VENDOR, 'tessdata', `${l}.traineddata.gz`));
}

if (wantBest) {
  console.log(`\nDownloading high-accuracy models (best): ${langList.join(', ')}`);
  const zlib = await import('node:zlib');
  for (const l of langList) {
    const dest = path.join(VENDOR, 'tessdata-best', `${l}.traineddata.gz`);
    if (fs.existsSync(dest) && fs.statSync(dest).size > 0) { console.log('  exists ', path.relative(root, dest)); continue; }
    process.stdout.write(`  fetch  ${l} (best) ... `);
    const res = await fetch(`${TESSBEST_BASE}/${l}.traineddata`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const raw = Buffer.from(await res.arrayBuffer());
    ensure(path.dirname(dest));
    fs.writeFileSync(dest, zlib.gzipSync(raw));
    console.log(`ok (${(raw.length / 1e6).toFixed(1)} MB)`);
  }
}

console.log('\nDone. Vendor assets are in public/vendor/. Run:  npm start');
