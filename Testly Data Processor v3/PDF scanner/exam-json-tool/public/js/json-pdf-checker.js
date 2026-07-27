// JSON <-> PDF checker: verify a FINISHED exam JSON against its source English +
// Hindi PDFs by rendering both languages' text side by side next to a crop of
// the matching PDF page, for every question. Fields are editable in place;
// when the JSON was opened via "Open JSON file…" (File System Access API),
// edits auto-save straight back into that same file on disk.
//
// PDF rendering (mupdf text-layer read / Tesseract OCR fallback, per-line colour
// sampling for the correct-answer detection) mirrors app.js's processPdf() —
// duplicated here rather than imported so this page can't regress the main tool.
import Tesseract from '../vendor/tesseract/tesseract.esm.min.js';
import katex from '../vendor/katex/katex.mjs';
import {
  extractQuestions, extractQuestionsFromText, documentHasTextLayer,
  matchByQuestionId, matchQuestions, regionColor, isContentPage,
} from './core.js';

const url = (p) => new URL(p, import.meta.url).href;
const TESS = {
  workerPath: url('../vendor/tesseract/worker.min.js'),
  corePath: url('../vendor/tesseract-core/tesseract-core-simd-lstm.wasm.js'),
};
const LANGPATH = { fast: url('../vendor/tessdata'), best: url('../vendor/tessdata-best') };

let _mupdf = null;
async function getMupdf() {
  if (!_mupdf) _mupdf = await import(url('../vendor/mupdf/mupdf.js'));
  return _mupdf;
}

const $ = (s) => document.querySelector(s);
const el = (t, cls, html) => { const e = document.createElement(t); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const esc = (s) => (s || '').replace(/[&<>"]/g, (c) => ({ '&': '&lt;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] || c));

// ------------------------------- state ---------------------------------
const S = {
  files: { en: null, hi: null },
  finalJson: '',
  root: null,     // parsed JSON root, whatever shape it came in as
  sections: [],   // reference into root — mutating a section mutates root too
  examInfo: null, // reference into root's exam_info, if present
  fileHandle: null, // FileSystemFileHandle when opened via the picker — write target for auto-save
  enImages: [], hiImages: [],
  imgCache: new Map(),
  enScan: null, hiScan: null,   // extractQuestionsFromText/extractQuestions results
  map: [],       // enScan index -> hiScan index | null (via matchByQuestionId/matchQuestions)
};

// ---------------------------- file inputs -------------------------------
function updateRunEnabled() {
  $('#btn-run').disabled = !(S.files.en || S.files.hi) || !S.finalJson.trim();
}
function wireDrop(kind) {
  const drop = $(`#drop-${kind}`), input = $(`#file-${kind}`), name = $(`#name-${kind}`);
  const set = (file) => {
    if (!file) return;
    S.files[kind] = file; name.textContent = file.name; drop.classList.add('set');
    updateRunEnabled();
  };
  input.addEventListener('change', () => set(input.files[0]));
  drop.addEventListener('dragover', (e) => { e.preventDefault(); drop.classList.add('hover'); });
  drop.addEventListener('dragleave', () => drop.classList.remove('hover'));
  drop.addEventListener('drop', (e) => {
    e.preventDefault(); drop.classList.remove('hover');
    const f = e.dataTransfer.files[0]; if (f) { input.files = e.dataTransfer.files; set(f); }
  });
}
wireDrop('en'); wireDrop('hi');

const jsonTa = $('#json-final');
jsonTa.addEventListener('input', () => {
  S.finalJson = jsonTa.value;
  jsonTa.classList.toggle('bad', false); jsonTa.classList.toggle('set', false);
  if (jsonTa.value.trim()) {
    try {
      const { root, sections, examInfo } = parseFinalJson(jsonTa.value);
      S.root = root; S.sections = sections; S.examInfo = examInfo;
      jsonTa.classList.add('set');
      renderExamInfoBox();
    } catch { jsonTa.classList.add('bad'); }
  }
  updateRunEnabled();
});

const HAS_FS_ACCESS = 'showOpenFilePicker' in window;
if (!HAS_FS_ACCESS) $('#json-file-hint').textContent = 'Auto-save to the original file needs Chrome or Edge — use Copy/Download JSON instead.';

$('#btn-load-json-file').addEventListener('click', async () => {
  if (HAS_FS_ACCESS) {
    let handle;
    try {
      [handle] = await window.showOpenFilePicker({ types: [{ description: 'JSON', accept: { 'application/json': ['.json'] } }] });
    } catch (e) { if (e && e.name !== 'AbortError') { console.error(e); alert('Could not open file: ' + e.message); } return; }
    let perm = await handle.queryPermission({ mode: 'readwrite' });
    if (perm !== 'granted') perm = await handle.requestPermission({ mode: 'readwrite' });
    const file = await handle.getFile();
    const text = await file.text();
    S.fileHandle = perm === 'granted' ? handle : null;
    jsonTa.value = text;
    $('#json-file-name').textContent = file.name + (S.fileHandle ? ' — edits auto-save here' : ' — read-only (write permission denied)');
    jsonTa.dispatchEvent(new Event('input'));
    return;
  }
  $('#file-json').click();
});
$('#file-json').addEventListener('change', async () => {
  const f = $('#file-json').files[0]; if (!f) return;
  S.fileHandle = null;
  jsonTa.value = await f.text();
  $('#json-file-name').textContent = f.name + ' — no auto-save (use Copy/Download JSON)';
  jsonTa.dispatchEvent(new Event('input'));
});

$('#btn-copy-json').addEventListener('click', async () => {
  if (!S.root) return;
  await navigator.clipboard.writeText(JSON.stringify(S.root, null, 2));
  const b = $('#btn-copy-json'); b.textContent = '✓ Copied!'; setTimeout(() => (b.textContent = '📋 Copy JSON'), 1200);
});
$('#btn-download-json').addEventListener('click', () => {
  if (!S.root) return;
  const name = ($('#json-file-name').textContent || 'checked.json').split(' — ')[0] || 'checked.json';
  const blob = new Blob([JSON.stringify(S.root, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name;
  a.click(); URL.revokeObjectURL(a.href);
});

// ------------------------- finished-JSON parsing -------------------------
// Accepts the export shape [{ exam_info, sections }], a bare { exam_info,
// sections } object, or a plain sections array. Returns { root, sections,
// examInfo } where `sections`/`examInfo` are live references into `root` —
// mutating either mutates root (and therefore what gets saved) directly.
function parseFinalJson(text) {
  const root = JSON.parse(text);
  if (Array.isArray(root) && root.length && root[0] && typeof root[0] === 'object' && Array.isArray(root[0].sections)) return { root, sections: root[0].sections, examInfo: root[0].exam_info || null };
  if (root && typeof root === 'object' && !Array.isArray(root) && Array.isArray(root.sections)) return { root, sections: root.sections, examInfo: root.exam_info || null };
  if (Array.isArray(root)) return { root, sections: root, examInfo: null };
  throw new Error('Unrecognised JSON shape — expected [{ exam_info, sections }] or a sections array.');
}

// ---------------------------- exam_info display ---------------------------
// Read-only summary strip shown at the top of the review step. Key fields as
// pills (mirrors the "row-top" pill look), everything else in a collapsed
// raw-JSON dump so nothing is hidden even if a field isn't called out here.
function renderExamInfoBox() {
  const box = $('#exam-info-box');
  const ei = S.examInfo;
  if (!ei) { box.classList.add('hidden'); box.innerHTML = ''; return; }
  box.classList.remove('hidden');
  box.innerHTML = '';
  box.appendChild(el('div', 'exam-info-title', esc(ei.exam_display_name || ei.exam_name || 'Exam info')));
  const pills = el('div', 'stats');
  const pill = (label, val) => { if (val == null || val === '') return; pills.appendChild(el('span', 'pill', `${esc(label)}: <b>${esc(String(val))}</b>`)); };
  pill('CEN', ei.cen_number);
  pill('Date', ei.date);
  pill('Shift', ei.shift);
  pill('Stage', ei.stage);
  pill('Level', ei.level);
  pill('Duration', ei.duration_minutes && ei.duration_minutes + ' min');
  pill('Total Qs', ei.total_questions);
  if (Array.isArray(ei.subjects) && ei.subjects.length) pill('Subjects', ei.subjects.length);
  pill('Conducting body', ei.conducting_body);
  box.appendChild(pills);
  const det = el('details', 'exam-info-raw');
  det.appendChild(el('summary', null, 'Full exam_info JSON'));
  const pre = el('pre'); pre.textContent = JSON.stringify(ei, null, 2);
  det.appendChild(pre);
  box.appendChild(det);
}

// ------------------------------ auto-save ---------------------------------
function setSaveStatus(s) {
  const n = $('#save-status'); if (!n) return;
  n.className = 'save-status ' + (s || '');
  n.textContent = s === 'saving' ? 'saving…' : s === 'saved' ? '✓ auto-saved to file' : s === 'error' ? '⚠ auto-save failed' : s === 'nofile' ? 'not opened from a file — edits stay in the browser only' : '';
}
let saveTimer = null;
function scheduleSave() {
  if (!S.fileHandle) { setSaveStatus('nofile'); return; }
  setSaveStatus('saving');
  clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    try {
      const w = await S.fileHandle.createWritable();
      await w.write(JSON.stringify(S.root, null, 2));
      await w.close();
      setSaveStatus('saved');
    } catch (e) { console.error('auto-save failed', e); setSaveStatus('error'); }
  }, 600);
}
function autosize(ta) { ta.style.height = 'auto'; ta.style.height = (ta.scrollHeight + 2) + 'px'; }

// A block with latex:"true" holds inline $...$ LaTeX spans mixed with plain
// text (per the export schema — see CLAUDE.md's "LaTeX flag" note). Render
// each $...$ span with KaTeX and leave the rest as plain text, so a question
// like "Simplify $\frac{a}{b}$." reads as maths, not raw backslash soup.
function renderLatexPreview(text) {
  const wrap = el('div', 'content-text-preview');
  const parts = String(text || '').split(/(\$[^$]*\$)/g);
  for (const part of parts) {
    if (!part) continue;
    if (part.length > 1 && part.startsWith('$') && part.endsWith('$')) {
      const span = document.createElement('span');
      try { katex.render(part.slice(1, -1), span, { throwOnError: false, displayMode: false }); }
      catch { span.textContent = part; }
      wrap.appendChild(span);
    } else {
      const span = document.createElement('span');
      span.innerHTML = esc(part).replace(/ ?\n/g, '<br>');
      wrap.appendChild(span);
    }
  }
  return wrap;
}

// -------------------- content-block rendering (editable) -----------------
// Renders a question/option "content" array (list of { type, value, latex? })
// for one language into a DOM node, editable in place. Edits mutate the block
// objects directly (they're references into S.root) and call onEdit().
function renderContent(content, lang, onEdit) {
  const wrap = el('div', 'content-blocks');
  for (const block of content || []) {
    if (block.type === 'table') {
      const tbl = el('table', 'content-table');
      const headers = (block.value && block.value.headers) || [];
      if (headers.length) {
        const thead = el('thead');
        const tr = el('tr');
        for (const h of headers) tr.appendChild(el('th', null, esc((h && h[lang]) || '')));
        thead.appendChild(tr); tbl.appendChild(thead);
      }
      const rows = (block.value && block.value.rows) || [];
      const tbody = el('tbody');
      for (const row of rows) {
        const tr = el('tr');
        const cols = Object.keys(row).sort((a, b) => {
          const na = parseInt(a.replace(/\D/g, ''), 10) || 0, nb = parseInt(b.replace(/\D/g, ''), 10) || 0;
          return na - nb;
        });
        for (const c of cols) {
          const td = el('td');
          const inp = el('input'); inp.type = 'text';
          inp.value = (row[c] && row[c][lang]) || '';
          inp.addEventListener('input', () => {
            if (!row[c]) row[c] = { en: '', hi: '' };
            row[c][lang] = inp.value;
            onEdit();
          });
          td.appendChild(inp);
          tr.appendChild(td);
        }
        tbody.appendChild(tr);
      }
      tbl.appendChild(tbody);
      wrap.appendChild(tbl);
    } else {
      const ta = el('textarea', 'content-text q-text' + (block.latex ? ' latex' : ''));
      ta.rows = 1;
      ta.value = (block.value && block.value[lang]) || '';
      let preview = block.latex ? renderLatexPreview(ta.value) : null;
      ta.addEventListener('input', () => {
        if (!block.value) block.value = { en: '', hi: '' };
        block.value[lang] = ta.value;
        autosize(ta);
        if (preview) { const np = renderLatexPreview(ta.value); preview.replaceWith(np); preview = np; }
        onEdit();
      });
      wrap.appendChild(ta);
      if (preview) wrap.appendChild(preview);
      requestAnimationFrame(() => autosize(ta));
    }
  }
  return wrap;
}

// --------------------------- progress UI ---------------------------------
const prog = $('#progress');
function logLine(id, text) {
  let n = document.getElementById(id);
  if (!n) { n = el('div'); n.id = id; prog.appendChild(n); }
  n.textContent = text;
}
function bar(id, frac) {
  let b = document.getElementById(id);
  if (!b) { b = el('div', 'bar'); b.id = id; b.innerHTML = '<i></i>'; prog.appendChild(b); }
  b.firstChild.style.width = Math.round(frac * 100) + '%';
}

// ------------------- PDF -> per-page lines (text layer / OCR) ------------
function linesFromBlocks(data) {
  const out = [];
  for (const b of data.blocks || [])
    for (const p of b.paragraphs || [])
      for (const l of p.lines || [])
        out.push({ text: (l.text || '').replace(/\n/g, ' ').trim(), bbox: l.bbox, conf: Math.round(l.confidence) });
  return out;
}
function structuredLines(page, scale) {
  let st;
  try { st = JSON.parse(page.toStructuredText().asJSON()); } catch { return []; }
  const out = [];
  for (const b of st.blocks || []) {
    if (b.type && b.type !== 'text') continue;
    for (const l of b.lines || []) {
      const bb = l.bbox; if (!bb) continue;
      const text = (l.text || '').replace(/\s+/g, ' ').trim();
      if (!text) continue;
      out.push({ text, bbox: { x0: bb.x * scale, y0: bb.y * scale, x1: (bb.x + bb.w) * scale, y1: (bb.y + bb.h) * scale } });
    }
  }
  return out;
}

async function processPdf(kind, file, langs, dpi, useBest) {
  const tag = kind.toUpperCase();
  logLine(`${kind}-h`, `${tag}: loading PDF…`);
  const mupdf = await getMupdf();
  const bytes = new Uint8Array(await file.arrayBuffer());
  const doc = mupdf.Document.openDocument(bytes, 'application/pdf');
  const n = doc.countPages();
  const scale = dpi / 72;

  const textPages = [];
  for (let i = 0; i < n; i++) {
    const page = doc.loadPage(i);
    textPages.push({ page, lines: structuredLines(page, scale) });
  }
  const useText = documentHasTextLayer(textPages.map((p) => ({ lines: p.lines })));

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const renderPage = async (page) => {
    const pix = page.toPixmap(mupdf.Matrix.scale(scale, scale), mupdf.ColorSpace.DeviceRGB, false, true);
    const bmp = await createImageBitmap(new Blob([pix.asPNG()], { type: 'image/png' }));
    canvas.width = bmp.width; canvas.height = bmp.height;
    ctx.drawImage(bmp, 0, 0); bmp.close && bmp.close();
    pix.destroy && pix.destroy();
    return { w: canvas.width, h: canvas.height };
  };

  const pages = [];
  if (useText) {
    logLine(`${kind}-h`, `${tag}: reading embedded text layer (${n} pages, no OCR needed)…`);
    for (let i = 0; i < n; i++) {
      const { page, lines } = textPages[i];
      const { w, h } = await renderPage(page);
      const img = ctx.getImageData(0, 0, w, h);
      for (const l of lines) l.color = regionColor(img, l.bbox).color;
      pages.push({ img: null, lines, imgUrl: canvas.toDataURL('image/jpeg', 0.72), w, h });
      page.destroy && page.destroy();
      bar(`${kind}-b`, (i + 1) / n);
    }
    canvas.width = canvas.height = 0;
    doc.destroy && doc.destroy();
    logLine(`${kind}-h`, `${tag}: text layer read (${n} pages).`);
    return { pages, textLayer: true };
  }

  let pageDone = 0;
  const worker = await Tesseract.createWorker(langs.split('+'), 1, {
    ...TESS,
    langPath: useBest ? LANGPATH.best : LANGPATH.fast,
    logger: (m) => { if (m.status === 'recognizing text') bar(`${kind}-b`, (pageDone + m.progress) / n); },
  });
  for (let i = 0; i < n; i++) {
    logLine(`${kind}-h`, `${tag}: OCR page ${i + 1}/${n}…`);
    const { page } = textPages[i];
    const { w, h } = await renderPage(page);
    const { data } = await worker.recognize(canvas, {}, { blocks: true });
    const lines = linesFromBlocks(data);
    const img = ctx.getImageData(0, 0, w, h);
    for (const l of lines) l.color = regionColor(img, l.bbox).color;
    pages.push({ img: null, lines, imgUrl: canvas.toDataURL('image/jpeg', 0.72), w, h });
    page.destroy && page.destroy();
    pageDone = i + 1; bar(`${kind}-b`, pageDone / n);
  }
  canvas.width = canvas.height = 0;
  doc.destroy && doc.destroy();
  await worker.terminate();
  logLine(`${kind}-h`, `${tag}: OCR done (${n} pages).`);
  return { pages, textLayer: false };
}

// ------------------------------- run ------------------------------------
$('#btn-run').addEventListener('click', run);
async function run() {
  const dpi = parseInt($('#opt-dpi').value, 10) || 200;
  const useBest = $('#opt-best').checked;
  $('#btn-run').disabled = true;
  prog.classList.remove('hidden'); prog.innerHTML = '';
  try {
    if (!S.root || !S.sections.length) { const { root, sections, examInfo } = parseFinalJson(S.finalJson); S.root = root; S.sections = sections; S.examInfo = examInfo; }
    renderExamInfoBox();

    let enRes = null, hiRes = null;
    if (S.files.en) enRes = await processPdf('en', S.files.en, $('#opt-lang-en').value.trim() || 'eng', dpi, useBest);
    if (S.files.hi) hiRes = await processPdf('hi', S.files.hi, $('#opt-lang-hi').value.trim() || 'hin+eng', dpi, useBest);

    const pagesFor = (res) => !res ? [] : (res.textLayer ? res.pages : res.pages.filter(isContentPage));
    const enList = pagesFor(enRes);
    const hiList = pagesFor(hiRes);
    S.enImages = enList.map((p) => ({ url: p.imgUrl, w: p.w, h: p.h }));
    S.hiImages = hiList.map((p) => ({ url: p.imgUrl, w: p.w, h: p.h }));
    S.imgCache.clear();

    const extract = (res, list) => !res ? null : (res.textLayer ? extractQuestionsFromText(list, { defaultSection: null }) : extractQuestions(list, { defaultSection: null }));
    S.enScan = extract(enRes, enList);
    S.hiScan = extract(hiRes, hiList);

    S.map = [];
    if (S.enScan && S.hiScan) {
      const haveIds = S.enScan.questions.some((q) => q.qid) && S.hiScan.questions.some((q) => q.qid);
      const pairs = haveIds ? matchByQuestionId(S.enScan.questions, S.hiScan.questions) : matchQuestions(S.enScan.questions, S.hiScan.questions);
      S.map = S.enScan.questions.map(() => null);
      for (const p of pairs) if (p.en != null) S.map[p.en] = p.hi;
    }

    renderResults();
    $('#step-review').classList.remove('hidden');
    $('#step-review').scrollIntoView({ behavior: 'smooth' });
  } catch (e) {
    console.error(e);
    logLine('err', 'Error: ' + e.message);
  } finally {
    $('#btn-run').disabled = false;
  }
}

// ------------------------------ results ----------------------------------
// A section's `id` ends in "_q<N>" — N is the question's 1-based position in
// the ORIGINAL full PDF scan (assigned once, at export time), which survives
// later deletions from the exported JSON. Re-deriving the PDF index from that
// suffix (rather than the section's own array position) keeps the PDF crop
// correctly aligned even if some questions were later removed from the JSON.
function pdfIndexFor(section, fallbackIndex) {
  const m = String(section.id || '').match(/_q(\d+)$/);
  if (m) return parseInt(m[1], 10) - 1;
  return fallbackIndex;
}

function cropBlock(label, images, region) {
  const b = el('div', 'pdfcrop fill');
  b.appendChild(el('div', 'crop-label', label + ' — source PDF'));
  const cv = el('canvas');
  cv.style.width = '100%';
  b.appendChild(cv);
  drawCrop(cv, images, region);
  return b;
}
function ensureImg(url) {
  if (!S.imgCache.has(url)) {
    S.imgCache.set(url, new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.src = url; }));
  }
  return S.imgCache.get(url);
}
async function drawCrop(canvas, images, region) {
  if (!region) return;
  const pg = images[region.page]; if (!pg) return;
  const im = await ensureImg(pg.url);
  const padY = 12, padX = 24;
  const sx = Math.max(0, region.x0 - padX);
  const sy = Math.max(0, region.y0 - padY);
  const sw = Math.min(pg.w, region.x1 + padX) - sx;
  const sh = Math.min(pg.h, region.y1 + padY) - sy;
  if (sw <= 0 || sh <= 0) return;
  const TW = Math.min(sw, 1100), scale = TW / sw;
  canvas.width = Math.round(sw * scale);
  canvas.height = Math.round(sh * scale);
  canvas.getContext('2d').drawImage(im, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
}

function langCol(lang, section, rowEl) {
  const col = el('div', 'col');
  col.appendChild(el('div', 'lang', lang === 'en' ? 'English' : 'Hindi'));
  col.appendChild(renderContent(section.question, lang, scheduleSave));
  const optWrap = el('div', 'opts');
  for (const opt of section.options || []) {
    const L = opt.key;
    const optRow = el('div', 'opt' + (section.correct_answer === L ? ' correct' : ''));
    optRow.dataset.letter = L;
    const radio = el('input'); radio.type = 'radio'; radio.name = `c-${lang}-${section.id || ''}`;
    radio.checked = section.correct_answer === L;
    radio.title = 'Mark as correct answer';
    radio.addEventListener('change', () => {
      section.correct_answer = L;
      for (const o of rowEl.querySelectorAll('.opt')) o.classList.toggle('correct', o.dataset.letter === L);
      for (const r of rowEl.querySelectorAll(`input[type=radio][name^="c-"]`)) r.checked = r.closest('.opt').dataset.letter === L;
      scheduleSave();
    });
    optRow.appendChild(radio);
    optRow.appendChild(el('span', 'ltr', esc(L)));
    const body = el('div', 'opt-text');
    body.appendChild(renderContent(opt.content, lang, scheduleSave));
    optRow.appendChild(body);
    optWrap.appendChild(optRow);
  }
  col.appendChild(optWrap);
  return col;
}

// Small editable text/select field used for the row-top metadata (subject_id,
// difficulty, tags). Keeps its own compact styling via the "sec" pill class.
function metaField(section, key, opts) {
  if (opts && opts.select) {
    const sel = el('select', 'sec');
    for (const v of opts.select) sel.appendChild(el('option', null, esc(v || '(none)')));
    sel.value = section[key] || '';
    sel.addEventListener('change', () => { section[key] = sel.value; scheduleSave(); });
    return sel;
  }
  const inp = el('input', 'sec'); inp.type = 'text';
  inp.value = opts && opts.join ? (Array.isArray(section[key]) ? section[key].join(', ') : '') : (section[key] || '');
  inp.style.width = (opts && opts.width) || '110px';
  inp.addEventListener('input', () => {
    section[key] = opts && opts.join ? inp.value.split(',').map((s) => s.trim()).filter(Boolean) : inp.value;
    scheduleSave();
  });
  return inp;
}

function renderRow(i, section) {
  const row = el('div', 'row'); row.dataset.i = i;

  const top = el('div', 'row-top');
  top.appendChild(el('span', 'num', '#' + (i + 1)));
  top.appendChild(el('span', 'sec', esc('id: ' + (section.id || '?'))));
  top.appendChild(metaField(section, 'subject_id', { width: '150px' }));
  top.appendChild(metaField(section, 'difficulty', { select: ['', 'easy', 'moderate', 'hard'] }));
  top.appendChild(metaField(section, 'tags', { join: true, width: '220px' }));
  row.appendChild(top);

  const pdfIdx = pdfIndexFor(section, i);
  const enQ = S.enScan && S.enScan.questions[pdfIdx];
  const hiIdx = enQ ? S.map[pdfIdx] : null;
  const hiQ = hiIdx != null && S.hiScan ? S.hiScan.questions[hiIdx] : null;
  const hasEnCrop = enQ && enQ.region && S.enImages.length;
  const hasHiCrop = hiQ && hiQ.region && S.hiImages.length;

  if (hasEnCrop || hasHiCrop) {
    const strip = el('div', 'crops side');
    if (hasEnCrop) strip.appendChild(cropBlock('English', S.enImages, enQ.region));
    else if (S.files.en) strip.appendChild(el('div', 'col empty', 'no PDF match for this question'));
    if (hasHiCrop) strip.appendChild(cropBlock('Hindi', S.hiImages, hiQ.region));
    else if (S.files.hi) strip.appendChild(el('div', 'col empty', 'no PDF match for this question'));
    row.appendChild(strip);
  }

  const cols = el('div', 'cols');
  cols.appendChild(langCol('en', section, row));
  cols.appendChild(langCol('hi', section, row));
  row.appendChild(cols);

  return row;
}

function renderResults() {
  const rows = $('#rows'); rows.innerHTML = '';
  S.sections.forEach((s, i) => rows.appendChild(renderRow(i, s)));
  const enCount = S.enScan ? S.enScan.questions.length : 0;
  const hiCount = S.hiScan ? S.hiScan.questions.length : 0;
  $('#stats').innerHTML = '';
  const stat = (label) => $('#stats').appendChild(el('span', 'pill', label));
  stat(`<b>${S.sections.length}</b> JSON questions`);
  if (S.files.en) stat(`<b>${enCount}</b> English PDF questions`);
  if (S.files.hi) stat(`<b>${hiCount}</b> Hindi PDF questions`);
  if (S.files.en && enCount !== S.sections.length) stat(`⚠ count mismatch (JSON vs English PDF)`);
  applyFilter();
}

// Question/option text now lives in <textarea>/<input> values, which
// .textContent doesn't see — fold those in too so search still matches them.
function rowText(row) {
  const parts = [row.textContent];
  for (const f of row.querySelectorAll('textarea, input[type=text]')) parts.push(f.value);
  return parts.join(' ').toLowerCase();
}
function applyFilter() {
  const q = $('#search').value.trim().toLowerCase();
  for (const row of $('#rows').querySelectorAll('.row')) {
    row.classList.toggle('hidden', !!q && !rowText(row).includes(q));
  }
}
$('#search').addEventListener('input', applyFilter);

const btnJumpTop = $('#btn-jump-top');
btnJumpTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
window.addEventListener('scroll', () => btnJumpTop.classList.toggle('hidden', window.scrollY < 400));
