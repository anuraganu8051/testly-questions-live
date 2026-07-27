import Tesseract from '../vendor/tesseract/tesseract.esm.min.js';
import { extractQuestions, extractQuestionsFromText, documentHasTextLayer, matchQuestions, matchByQuestionId, alignOptionsByOptionId, regionColor, isContentPage, reorderOptions, alignEnglishJson, parseExamHeader, parseExamFilename, parseExamId, sectionToSubjectCode, subjectDisplayName } from './core.js';
import { annotate } from './translate.js';

// ---- vendored asset URLs (resolved against this module's location) ----
const url = (p) => new URL(p, import.meta.url).href;
const TESS = {
  workerPath: url('../vendor/tesseract/worker.min.js'),
  // Pinned to a specific file (not the directory) to skip tesseract.js's
  // relaxed-SIMD auto-detection: the "relaxedsimd" build is missing a symbol
  // (_ZN9tesseract13DotProductSSEEPKfS1_i) on some browser/CPU combos and
  // aborts every recognize() call. Plain SIMD is stable and just as fast.
  corePath: url('../vendor/tesseract-core/tesseract-core-simd-lstm.wasm.js'),
};
const LANGPATH = { fast: url('../vendor/tessdata'), best: url('../vendor/tessdata-best') };

// mupdf (WASM) renderer — loaded once. Renders page-images much sharper for OCR
// than pdf.js (which blurs Devanagari conjuncts when re-rasterising).
let _mupdf = null;
async function getMupdf() {
  if (!_mupdf) _mupdf = await import(url('../vendor/mupdf/mupdf.js'));
  return _mupdf;
}

// ------------------------------- state --------------------------------
const S = {
  files: { en: null, hi: null },
  jsonText: { en: '', hi: '' },  // pasted JSON (overrides OCR/text-layer text)
  savedBase: '',                 // export filename base, kept across reloads (S.files is gone after a restore)
  enJsonUsed: false,  // true once S.en was built from a pasted JSON (enables the raw-schema export)
  en: null,          // { questions: [...] }
  hi: null,
  map: [],           // map[enIndex] = hiIndex | null
  score: [],
  alt: [],
  bilingual: true,
  enImages: [],      // content-page images aligned to core's page index
  hiImages: [],
  examInfo: null,    // the editable exam_info object shown before Export
  baseDir: null,     // FileSystemDirectoryHandle for the folder exports are saved into
  showPdf: false,
  pdfZoom: 1,
  imgCache: new Map(),
  undoStack: [],     // { index, q, hi, score, alt } for deleted questions, most-recent last
  examHeader: null,  // parsed exam_info fields (PDF header text + filename)
  lastWorked: null,  // index of the question marked "stop here" — bookmarks where review was left off
};

const PDF_BASE = 1050;        // px width of a crop at zoom = 1
const PDF_SIDE_THRESH = 0.55; // zoom <= this -> show EN|HI side by side

const $ = (s) => document.querySelector(s);
const el = (t, cls, html) => { const e = document.createElement(t); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const esc = (s) => (s || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// ---------------------------- file inputs -----------------------------
function updateRunEnabled() {
  $('#btn-run').disabled = !(S.files.en || S.files.hi);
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

// Pasted-JSON inputs (question/option text override). Validate-on-input so the
// box turns green (valid array) / red (malformed) as you type.
function wireJson(kind) {
  const ta = $(`#json-${kind}`);
  ta.addEventListener('input', () => {
    const t = ta.value.trim();
    S.jsonText[kind] = t;
    ta.classList.toggle('set', false); ta.classList.toggle('bad', false);
    if (!t) return;
    try { const v = JSON.parse(t); ta.classList.toggle('set', Array.isArray(v)); ta.classList.toggle('bad', !Array.isArray(v)); }
    catch { ta.classList.add('bad'); }
  });
}
wireJson('en'); wireJson('hi');
function parseJsonInput(kind) {
  const t = (S.jsonText[kind] || '').trim();
  if (!t) return null;
  const v = JSON.parse(t);
  if (!Array.isArray(v)) throw new Error(`${kind === 'en' ? 'English' : 'Hindi'} JSON must be an array of question objects`);
  return v;
}

// --------------------------- progress UI ------------------------------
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

// ------------------- PDF -> per-page OCR lines ------------------------
function linesFromBlocks(data) {
  const out = [];
  for (const b of data.blocks || [])
    for (const p of b.paragraphs || [])
      for (const l of p.lines || [])
        out.push({ text: (l.text || '').replace(/\n/g, ' ').trim(), bbox: l.bbox, conf: Math.round(l.confidence) });
  return out;
}

// Convert a page's embedded structured text into our normalised line shape,
// with bboxes scaled to the rendered-pixel space (so colour sampling lines up).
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

  // First pass: read each page's embedded text layer. If the whole document has
  // one, we can skip OCR entirely (exact text + Question IDs, far more reliable).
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
      const { w, h } = await renderPage(page);            // render only for colour + crops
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

  // No text layer -> OCR fallback (scanned-image PDFs).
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

// ------------------------- exam_info extraction ------------------------
// Combines whatever can be read off the PDF's own cover-page text (page 1,
// before question-parsing discards it) and the uploaded filenames. English
// OCR is cleaner, so it wins; Hindi only fills in gaps English left blank.
function pageHeaderText(pages) {
  if (!pages || !pages.length) return '';
  // The cover/info block (Test Date, Test Time, marking scheme, letterhead) is
  // on the first page for scanned PDFs but page ~3 for the newer text-layer
  // ones, so scan the first few pages that precede the first question.
  const out = [];
  for (const pg of pages.slice(0, 4)) {
    if (pg.lines.some((l) => /^Q\s*[.．]?\s*\d/.test(l.text))) break; // reached questions
    out.push(...[...pg.lines].sort((a, b) => a.bbox.y0 - b.bbox.y0).map((l) => l.text));
  }
  return out.join(' ');
}
function buildExamHeader(enPages, hiPages) {
  const hEn = parseExamHeader(pageHeaderText(enPages));
  const hHi = parseExamHeader(pageHeaderText(hiPages));
  const fEn = parseExamFilename(S.files.en?.name);
  const fHi = parseExamFilename(S.files.hi?.name);
  const pick = (...vals) => vals.find((v) => v !== '' && v != null) ?? '';
  return {
    cen_number: pick(hEn.cen_number, hHi.cen_number),
    date: pick(hEn.date, hHi.date, fEn.date, fHi.date),
    year: pick(hEn.year, hHi.year, fEn.year, fHi.year),
    test_time: pick(hEn.test_time, hHi.test_time),
    shift: pick(hEn.shift, hHi.shift, fEn.shift, fHi.shift),
    stage: pick(hEn.stage, hHi.stage),
    level: pick(hEn.level, hHi.level),
    duration_minutes: pick(hEn.duration_minutes, hHi.duration_minutes) || null,
    conducting_body: pick(hEn.conducting_body, hHi.conducting_body),
    conducting_body_short: pick(hEn.conducting_body_short, hHi.conducting_body_short),
    exam_name: pick(fEn.exam_name, fHi.exam_name),
    paper_name: fEn.paper_name || fHi.paper_name || { label: '', value: '' },
    marking_scheme: (hEn.marking_scheme.correct != null ? hEn.marking_scheme : hHi.marking_scheme),
  };
}

// ------------------------------- run ----------------------------------
$('#btn-run').addEventListener('click', run);
async function run() {
  const dpi = parseInt($('#opt-dpi').value, 10) || 200;
  const useBest = $('#opt-best').checked;
  const single = $('#opt-single').checked;
  S.bilingual = !single && S.files.en && S.files.hi;
  $('#btn-run').disabled = true;
  prog.classList.remove('hidden'); prog.innerHTML = '';
  try {
    let enJsonData = null, hiJsonData = null;
    if (S.jsonText.en) { logLine('en-json-h', 'Reading English questions JSON…'); enJsonData = parseJsonInput('en'); }
    if (S.jsonText.hi) { logLine('hi-json-h', 'Reading Hindi questions JSON…'); hiJsonData = parseJsonInput('hi'); }

    let enRes = null, hiRes = null;
    if (S.files.en) enRes = await processPdf('en', S.files.en, $('#opt-lang-en').value.trim() || 'eng', dpi, useBest);
    if (!single && S.files.hi) hiRes = await processPdf('hi', S.files.hi, $('#opt-lang-hi').value.trim() || 'hin+eng', dpi, useBest);
    const enPages = enRes && enRes.pages, hiPages = hiRes && hiRes.pages;

    // The extractor and the crop-image list are fed the SAME page array so
    // region.page indexes line up. Text-layer path keeps ALL pages (section
    // headers can sit on a non-question page); OCR path filters to content pages
    // (extractQuestions filters internally by the same isContentPage predicate).
    const pagesFor = (res) => !res ? [] : (res.textLayer ? res.pages : res.pages.filter(isContentPage));
    const enList = pagesFor(enRes);
    const hiList = pagesFor(hiRes);
    S.enImages = enList.map((p) => ({ url: p.imgUrl, w: p.w, h: p.h }));
    S.hiImages = hiList.map((p) => ({ url: p.imgUrl, w: p.w, h: p.h }));
    S.imgCache.clear();

    S.examHeader = buildExamHeader(enPages, hiPages);

    const extract = (res, list) => !res ? null : (res.textLayer ? extractQuestionsFromText(list, { defaultSection: null }) : extractQuestions(list, { defaultSection: null }));
    const enScan = extract(enRes, enList);
    const hiScan = extract(hiRes, hiList);

    if (enJsonData) {
      // JSON supplies clean question/option text; the PDF scan contributes the
      // colour-detected correct answer, Question ID and source-page region.
      logLine('en-json-h', `Aligning ${enJsonData.length} English JSON questions to the scanned PDF…`);
      S.en = alignEnglishJson(enJsonData, enScan ? enScan.questions : []);
      S.enJsonUsed = true;
    } else {
      S.en = enScan;
      S.enJsonUsed = false;
    }
    if (hiJsonData && hiScan) {
      // Hindi JSON is in Hindi-PDF order -> align positionally (Devanagari text
      // is too sparse in latin tokens for content alignment).
      logLine('hi-json-h', `Aligning ${hiJsonData.length} Hindi JSON questions to the scanned PDF…`);
      const byIndex = hiJsonData.length === hiScan.questions.length;
      S.hi = alignEnglishJson(hiJsonData, hiScan.questions, { byIndex });
    } else {
      S.hi = hiScan;
    }
    // if only Hindi supplied, treat it as the primary list
    if (!S.en && S.hi) { S.en = S.hi; S.hi = null; S.enImages = S.hiImages; S.hiImages = []; S.enJsonUsed = false; }

    if (S.en && S.hi) {
      // Prefer exact Question-ID matching (new text-layer PDFs); fall back to
      // lexical TF-IDF matching (old scanned PDFs / missing IDs).
      const haveIds = S.en.questions.some((q) => q.qid) && S.hi.questions.some((q) => q.qid);
      const pairs = haveIds ? matchByQuestionId(S.en.questions, S.hi.questions) : matchQuestions(S.en.questions, S.hi.questions);
      S.map = S.en.questions.map(() => null); S.score = []; S.alt = [];
      for (const p of pairs) if (p.en != null) { S.map[p.en] = p.hi; S.score[p.en] = p.score; S.alt[p.en] = p.alternates; }
      // Auto-order Hindi options to match English via the shared Option IDs, so
      // identical options sit under the same A-D letter with no manual dragging.
      let reordered = 0;
      for (let i = 0; i < S.map.length; i++) {
        const hi = S.map[i] != null ? S.hi.questions[S.map[i]] : null;
        if (!hi) continue;
        const al = alignOptionsByOptionId(S.en.questions[i], hi);
        if (al.reordered) { hi.options = al.options; hi.correct = al.correct; hi.optionIds = al.optionIds; reordered++; }
      }
      if (reordered) logLine('align-h', `Auto-ordered Hindi options for ${reordered} questions via Option IDs.`);
      S.bilingual = true;
    } else {
      S.map = S.en.questions.map(() => null); S.bilingual = false;
    }
    $('#btn-json-en-raw').classList.toggle('hidden', !S.enJsonUsed);
    S.savedBase = base();
    S.examInfo = deriveExamInfo(buildSections());   // derive fresh exam_info for this paper
    hideRestoredBanner();
    renderReview();
    renderExamInfo();
    $('#step-review').classList.remove('hidden');
    $('#step-examinfo').classList.remove('hidden');
    $('#step-export').classList.remove('hidden');
    updateExport();
    persistImages();               // page images change only on a run — store them once here
    $('#step-review').scrollIntoView({ behavior: 'smooth' });
  } catch (e) {
    console.error(e);
    logLine('err', 'Error: ' + e.message);
  } finally {
    $('#btn-run').disabled = false;
  }
}

// ------------------------------ review --------------------------------
function usedHiSet() { const s = new Set(); for (const h of S.map) if (h != null) s.add(h); return s; }

function renderReview() {
  const en = S.en.questions;
  const rows = $('#rows'); rows.innerHTML = '';
  const needRev = (i) => {
    const e = en[i]; const h = S.bilingual && S.map[i] != null ? S.hi.questions[S.map[i]] : null;
    return e.needsReview || (h && h.needsReview) || (S.bilingual && (S.map[i] == null || (S.score[i] || 0) < 6));
  };
  for (let i = 0; i < en.length; i++) rows.appendChild(renderRow(i, needRev(i)));
  renderStats(); renderPool();
  applyFilter();
  const undoBtn = $('#btn-undo');
  undoBtn.disabled = S.undoStack.length === 0;
  undoBtn.textContent = S.undoStack.length ? `↩ Undo delete (${S.undoStack.length})` : '↩ Undo delete';
  // grow textareas to fit their content (once laid out & visible)
  requestAnimationFrame(() => {
    for (const ta of rows.querySelectorAll('.q-text, .opt-text')) {
      if (ta.offsetParent !== null) autosize(ta);
    }
  });
}

function renderRow(i, review) {
  const en = S.en.questions[i];
  const hi = S.bilingual && S.map[i] != null ? S.hi.questions[S.map[i]] : null;
  const row = el('div', 'row' + (review ? ' review' : '') + (S.lastWorked === i ? ' last-worked' : '')); row.dataset.i = i;

  const top = el('div', 'row-top');
  top.appendChild(el('span', 'num', '#' + (i + 1)));
  const lw = el('label', 'lw-mark'); lw.title = 'Mark this as the last question you worked on';
  const lwRadio = el('input'); lwRadio.type = 'radio'; lwRadio.name = 'lastWorked'; lwRadio.className = 'lw-radio';
  lwRadio.checked = S.lastWorked === i;
  lwRadio.addEventListener('change', () => setLastWorked(i));
  lw.appendChild(lwRadio);
  lw.appendChild(document.createTextNode(' stop here'));
  top.appendChild(lw);
  top.appendChild(subjectSelect(i, en));
  if (S.bilingual) {
    const sc = S.score[i] || 0;
    const conf = el('span', 'conf ' + (sc >= 6 ? 'good' : 'low'),
      S.map[i] == null ? '⚠ unmatched' : (sc >= 6 ? '✓ match ' + sc : '⚠ low ' + sc));
    top.appendChild(el('span', 'sec', esc(en.correct ? 'EN:' + en.correct : 'EN:?')));
    if (hi) top.appendChild(el('span', 'sec', esc(hi.correct ? 'HI:' + hi.correct : 'HI:?')));
    top.appendChild(conf);
    top.appendChild(matchSelect(i));
  }
  const del = el('button', 'del', '✕'); del.title = 'Delete this question';
  del.addEventListener('click', () => removeQuestion(i));
  top.appendChild(del);
  row.appendChild(top);

  const sideBySide = S.pdfZoom <= PDF_SIDE_THRESH;

  // zoomed-out: EN | HI side by side (both visible at once), below the row.
  // zoomed-in: EN crop above the question, HI crop below it.
  const hasEnCrop = en.region && S.enImages.length;
  const hasHiCrop = hi && hi.region && S.hiImages.length;
  if (S.showPdf && !sideBySide && hasEnCrop) row.appendChild(cropBlock('English', S.enImages, en.region, 'crop-top'));

  const cols = el('div', 'cols' + (S.bilingual ? ' three' : ''));
  cols.appendChild(colFor('en', i, en));
  if (S.bilingual) {
    if (hi) {
      const copyBtn = el('button', 'copy-arrow', '→');
      copyBtn.title = 'Copy all 4 English options (and correct answer) into Hindi';
      copyBtn.addEventListener('click', () => {
        hi.options = { ...en.options }; hi.correct = en.correct;
        renderReview(); updateExport();
      });
      cols.appendChild(copyBtn);
      cols.appendChild(colFor('hi', i, hi));
    } else {
      cols.appendChild(el('div', 'arrow-spacer'));
      cols.appendChild(el('div', 'col empty', 'no Hindi match — pick from the selector above'));
    }
  }
  row.appendChild(cols);

  if (S.showPdf) {
    if (sideBySide) {
      if (hasEnCrop || hasHiCrop) {
        const strip = el('div', 'crops side');
        if (hasEnCrop) strip.appendChild(cropBlock('English', S.enImages, en.region, 'fill'));
        if (hasHiCrop) strip.appendChild(cropBlock('Hindi', S.hiImages, hi.region, 'fill'));
        row.appendChild(strip);
      }
    } else if (hasHiCrop) {
      row.appendChild(cropBlock('Hindi', S.hiImages, hi.region, 'crop-bot'));
    }
  }
  return row;
}

// Bookmarks the row to resume review from later, without a full re-render:
// just move the "last-worked" class + radio state onto the newly picked row.
function setLastWorked(i) {
  S.lastWorked = i;
  for (const row of $('#rows').querySelectorAll('.row')) {
    const on = Number(row.dataset.i) === i;
    row.classList.toggle('last-worked', on);
    const radio = row.querySelector('.lw-radio');
    if (radio) radio.checked = on;
  }
  scheduleSave();
}

function jumpToLastWorked() {
  if (S.lastWorked == null) { alert('No question has been marked "stop here" yet.'); return; }
  const row = $('#rows').querySelector(`.row[data-i="${S.lastWorked}"]`);
  if (!row) { alert('The last-worked question could not be found (it may have been deleted).'); return; }
  row.scrollIntoView({ behavior: 'smooth', block: 'center' });
  row.classList.add('flash');
  setTimeout(() => row.classList.remove('flash'), 1500);
}

let _drag = null; // { lang, i, letter }

function colFor(lang, i, q) {
  const col = el('div', 'col');
  col.appendChild(el('div', 'lang', lang === 'en' ? 'English' : 'Hindi'));
  const qt = el('textarea', 'q-text'); qt.value = q.question; qt.rows = 1;
  qt.addEventListener('input', () => { q.question = qt.value; autosize(qt); updateExport(); });
  col.appendChild(qt);

  const applyOrder = (order) => {
    const res = reorderOptions(q.options, q.correct, order);
    q.options = res.options; q.correct = res.correct;
    renderReview(); updateExport();
  };

  const optWrap = el('div', 'opts');
  for (const L of ['A', 'B', 'C', 'D']) {
    const idx = 'ABCD'.indexOf(L);
    const opt = el('div', 'opt' + (q.correct === L ? ' correct' : ''));
    opt.dataset.letter = L;

    // reorder controls: a big drag handle + up/down buttons (one-click reorder)
    const ctrl = el('div', 'reorder');
    const handle = el('span', 'drag', '⠿'); handle.title = 'Drag to reorder'; handle.draggable = true;
    handle.addEventListener('dragstart', (e) => { _drag = { lang, i, letter: L }; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', L); opt.classList.add('dragging'); });
    handle.addEventListener('dragend', () => opt.classList.remove('dragging'));
    ctrl.appendChild(handle);
    const ups = el('div', 'nudge');
    const up = el('button', 'mv', '▲'); up.title = 'Move up'; up.disabled = idx === 0;
    up.addEventListener('click', () => applyOrder(swapLetters('ABCD'.split(''), idx, idx - 1)));
    const dn = el('button', 'mv', '▼'); dn.title = 'Move down'; dn.disabled = idx === 3;
    dn.addEventListener('click', () => applyOrder(swapLetters('ABCD'.split(''), idx, idx + 1)));
    ups.appendChild(up); ups.appendChild(dn); ctrl.appendChild(ups);
    opt.appendChild(ctrl);

    const radio = el('input'); radio.type = 'radio'; radio.name = `c-${lang}-${i}`; radio.checked = q.correct === L;
    radio.addEventListener('change', () => { q.correct = L; renderReview(); updateExport(); });
    opt.appendChild(radio);
    opt.appendChild(el('span', 'ltr', L));
    const ta = el('textarea', 'opt-text'); ta.value = q.options[L] || ''; ta.rows = 1;
    ta.addEventListener('input', () => { q.options[L] = ta.value; autosize(ta); updateExport(); });
    opt.appendChild(ta);

    // drop target
    opt.addEventListener('dragover', (e) => { if (_drag && _drag.lang === lang && _drag.i === i) { e.preventDefault(); opt.classList.add('drop'); } });
    opt.addEventListener('dragleave', () => opt.classList.remove('drop'));
    opt.addEventListener('drop', (e) => {
      e.preventDefault(); opt.classList.remove('drop');
      if (!_drag || _drag.lang !== lang || _drag.i !== i || _drag.letter === L) return;
      const order = moveLetter(['A', 'B', 'C', 'D'], _drag.letter, L);
      _drag = null; applyOrder(order);
    });
    optWrap.appendChild(opt);
  }
  col.appendChild(optWrap);
  return col;
}

function cropBlock(label, images, region, mode) {
  const b = el('div', 'pdfcrop ' + (mode || ''));
  b.appendChild(el('div', 'crop-label', label + ' — source PDF'));
  const cv = el('canvas');
  // 'fill' (side-by-side) fills its half column; otherwise px width scales with zoom
  cv.style.width = mode === 'fill' ? '100%' : (S.pdfZoom * PDF_BASE) + 'px';
  b.appendChild(cv);
  drawCrop(cv, images, region);
  return b;
}

// move option letter `from` to the position of `to`
function moveLetter(order, from, to) {
  const a = order.slice(); a.splice(a.indexOf(from), 1);
  a.splice(a.indexOf(to), 0, from);
  return a;
}
// swap two positions, return the resulting letter order (old letters in new slots)
function swapLetters(order, i, j) {
  const a = order.slice(); [a[i], a[j]] = [a[j], a[i]]; return a;
}

function removeQuestion(i) {
  S.undoStack.push({ index: i, q: S.en.questions[i], hi: S.map[i], score: S.score[i], alt: S.alt[i] });
  if (S.undoStack.length > 30) S.undoStack.shift();
  S.en.questions.splice(i, 1);
  S.map.splice(i, 1); S.score.splice(i, 1); S.alt.splice(i, 1);
  if (S.lastWorked != null) {
    if (S.lastWorked === i) S.lastWorked = null;
    else if (S.lastWorked > i) S.lastWorked -= 1;
  }
  renderReview(); updateExport();
}

function undoDelete() {
  const last = S.undoStack.pop();
  if (!last) return;
  const at = Math.min(last.index, S.en.questions.length);
  S.en.questions.splice(at, 0, last.q);
  S.map.splice(at, 0, last.hi); S.score.splice(at, 0, last.score); S.alt.splice(at, 0, last.alt);
  if (S.lastWorked != null && S.lastWorked >= at) S.lastWorked += 1;
  renderReview(); updateExport();
}

function autosize(ta) { ta.style.height = 'auto'; ta.style.height = (ta.scrollHeight + 2) + 'px'; }

// PDF crop rendering (side-by-side viewer)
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
  // crop tightly to the question's content box (bigger, more legible text)
  const padY = 12, padX = 24;
  const sx = Math.max(0, region.x0 - padX);
  const sy = Math.max(0, region.y0 - padY);
  const sw = Math.min(pg.w, region.x1 + padX) - sx;
  const sh = Math.min(pg.h, region.y1 + padY) - sy;
  if (sw <= 0 || sh <= 0) return;
  const TW = Math.min(sw, 1100), scale = TW / sw;   // internal resolution
  canvas.width = Math.round(sw * scale);
  canvas.height = Math.round(sh * scale);
  canvas.getContext('2d').drawImage(im, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
}

// Per-question subject dropdown — sets the question's subject_id. Its options
// are the exam_info subject codes (kept in sync when those codes are edited).
function subjectSelect(i, q) {
  const sel = el('select', 'subj-sel'); sel.title = 'subject_id for this question';
  const cur = effectiveSubjectId(q);
  sel.appendChild(new Option('— subject —', ''));
  const seen = new Set();
  for (const c of [...subjectCodeOptions(), cur]) {
    if (!c || seen.has(c)) continue; seen.add(c);
    sel.appendChild(new Option(c, c));
  }
  sel.value = cur || '';
  sel.addEventListener('change', () => {
    q.subjectId = sel.value;
    updateSubjectCounts();
    renderExamInfo();
    updateExport();
  });
  return sel;
}

function matchSelect(i) {
  const sel = el('select', 'match-sel');
  const used = usedHiSet();
  sel.appendChild(new Option('— no Hindi match —', ''));
  S.hi.questions.forEach((h, j) => {
    const label = `#${j + 1} ${(h.question || '').slice(0, 48)}`;
    const o = new Option(label, String(j), false, S.map[i] === j);
    if (used.has(j) && S.map[i] !== j) o.textContent = '· ' + o.textContent; // marker: already used
    sel.appendChild(o);
  });
  sel.value = S.map[i] == null ? '' : String(S.map[i]);
  sel.addEventListener('change', () => {
    const v = sel.value === '' ? null : parseInt(sel.value, 10);
    // free this hi index from any other en that holds it
    if (v != null) for (let k = 0; k < S.map.length; k++) if (k !== i && S.map[k] === v) S.map[k] = null;
    S.map[i] = v; S.score[i] = v == null ? 0 : (S.score[i] || 99);
    renderReview(); updateExport();
  });
  return sel;
}

function renderStats() {
  const en = S.en.questions;
  const stats = $('#stats'); stats.innerHTML = '';
  const add = (label, val) => stats.appendChild(el('span', 'pill', `${label} <b>${val}</b>`));
  add('English Qs', en.length);
  const enRev = en.filter((q) => q.needsReview).length;
  add('EN need review', enRev);
  if (S.bilingual) {
    add('Hindi Qs', S.hi.questions.length);
    const matched = S.map.filter((h) => h != null).length;
    add('matched', matched);
    add('unmatched EN', S.map.filter((h) => h == null).length);
    add('unmatched HI', S.hi.questions.length - usedHiSet().size);
  }
}

function renderPool() {
  const pool = $('#unmatched-hi'); pool.innerHTML = '';
  if (!S.bilingual) return;
  const used = usedHiSet();
  const un = S.hi.questions.map((h, j) => ({ h, j })).filter((x) => !used.has(x.j));
  if (!un.length) return;
  pool.appendChild(el('h3', null, `Unmatched Hindi questions (${un.length}) — assign them via a row's selector above`));
  const items = el('div', 'pool-items');
  for (const { h, j } of un) items.appendChild(el('div', 'chip', `#${j + 1} · ${esc((h.question || '').slice(0, 70))}`));
  pool.appendChild(items);
}

// ---- AI translation boost (optional) ----
$('#btn-boost').addEventListener('click', boostMatch);
async function boostMatch() {
  if (!S.bilingual) return;
  const btn = $('#btn-boost'); const orig = btn.textContent; btn.disabled = true;
  const status = (m) => { btn.textContent = '✨ ' + m; };
  try {
    // translate only the still-unmatched Hindi questions (cheaper)
    const used = usedHiSet();
    const targets = S.hi.questions.filter((_, j) => !used.has(j));
    if (!targets.length) { status('nothing to match'); return; }
    await annotate(targets, status);
    status('re-matching…');
    // re-run matching with translated tokens; adopt improvements ONLY for
    // rows the user hasn't matched yet (don't disturb existing/manual matches).
    const fresh = matchQuestions(S.en.questions, S.hi.questions);
    const used2 = usedHiSet();
    let added = 0;
    for (const p of fresh) {
      if (p.en == null || p.hi == null) continue;
      if (S.map[p.en] != null) continue;         // keep existing
      if (used2.has(p.hi)) continue;             // hi already taken
      if (p.score < 4) continue;                 // low-confidence guard
      S.map[p.en] = p.hi; S.score[p.en] = p.score; used2.add(p.hi); added++;
    }
    renderReview(); updateExport();
    btn.textContent = `✨ +${added} matched`;
    setTimeout(() => (btn.textContent = orig), 2500);
  } catch (e) {
    console.error(e);
    btn.textContent = '✨ boost failed (needs internet once)';
    setTimeout(() => (btn.textContent = orig), 3000);
  } finally {
    btn.disabled = false;
  }
}

// ---- undo delete ----
$('#btn-undo').addEventListener('click', undoDelete);

// ---- PDF side-by-side toggle + zoom ----
$('#opt-showpdf').addEventListener('change', (e) => { S.showPdf = e.target.checked; document.getElementById('pdf-zoom-wrap').classList.toggle('hidden', !S.showPdf); renderReview(); });
$('#pdf-zoom').addEventListener('input', (e) => {
  const prevSide = S.pdfZoom <= PDF_SIDE_THRESH;
  S.pdfZoom = parseFloat(e.target.value);
  const nowSide = S.pdfZoom <= PDF_SIDE_THRESH;
  if (prevSide !== nowSide) { renderReview(); return; } // layout changes -> re-render
  if (nowSide) return; // side-by-side mode fills width; nothing to resize
  for (const c of document.querySelectorAll('.pdfcrop canvas')) c.style.width = (S.pdfZoom * PDF_BASE) + 'px';
});

// ---- filter / search ----
$('#filter-review').addEventListener('change', applyFilter);
$('#search').addEventListener('input', applyFilter);
function applyFilter() {
  const onlyRev = $('#filter-review').checked;
  const q = $('#search').value.trim().toLowerCase();
  for (const row of document.querySelectorAll('.row')) {
    const isRev = row.classList.contains('review');
    const txt = row.textContent.toLowerCase();
    row.classList.toggle('hidden', (onlyRev && !isRev) || (q && !txt.includes(q)));
  }
}

// ------------------------------ export --------------------------------
function pack(q) {
  if (!q) return null;
  return { question: q.question, options: { ...q.options }, correct: q.correct };
}
// ---- final export format: [{ exam_info, sections: [...] }] ----
// Matches a specific target schema (see finalJsonFormate.json): bilingual
// content blocks per question/option, exam_info describing the paper as a
// whole. Any extra fields the uploaded English JSON had (beyond the ones
// this schema defines) are preserved verbatim via the trailing `...restRaw`.
// A `$…$` span containing a LaTeX control char (\ ^ _ { }) — distinguishes real
// LaTeX like "$\frac{a}{b}$" from plain currency like "$5". When present, the
// block is tagged `latex:"true"` so a downstream renderer knows to render it.
const LATEX_RE = /\$[^$]*[\\^_{}][^$]*\$/;
const hasLatex = (s) => LATEX_RE.test(s || '');
function contentBlock(enText, hiText) {
  const en = enText || '', hi = hiText || '';
  const block = { type: 'text' };
  if (hasLatex(en) || hasLatex(hi)) block.latex = 'true';
  block.value = { en, hi };
  return [block];
}
// A question's subject_id: an explicit per-question override (set via the review
// dropdown) wins, else the uploaded JSON's subject_id, else derived from the
// detected PDF section.
function effectiveSubjectId(q) {
  if (q.subjectId != null) return q.subjectId;
  const raw = q.raw || {};
  return raw.subject_id || sectionToSubjectCode(q.section) || '';
}
// The subject codes offered in the per-question dropdown — the exam_info
// subjects' codes (minus the "full_test" aggregate), so the two stay linked.
function subjectCodeOptions() {
  return [...new Set((S.examInfo?.subjects || []).map((s) => s.subject_code).filter((c) => c && c !== 'full_test'))];
}
function buildSections() {
  const en = S.en.questions;
  return en.map((q, i) => {
    const hi = S.bilingual && S.map[i] != null ? S.hi.questions[S.map[i]] : null;
    const raw = q.raw || {};
    const {
      q_number: _qn, q_order: _qo, id: _id, question_type: _qt, subject_id: _sid,
      question: _q, options: _op, correct_answer: _ca, difficulty: _d, tags: _t, solution: _s,
      ...restRaw
    } = raw;
    const qNumber = raw.q_number ?? q.srcNo ?? (i + 1);
    return {
      q_number: qNumber,
      q_order: raw.q_order ?? qNumber,
      id: raw.id ?? '',
      question_type: raw.question_type ?? 'mcq',
      subject_id: effectiveSubjectId(q),
      question: contentBlock(q.question, hi ? hi.question : ''),
      options: ['A', 'B', 'C', 'D'].map((L) => ({
        key: L,
        content: contentBlock(q.options[L], hi ? hi.options[L] : ''),
      })),
      correct_answer: q.correct || '',
      difficulty: raw.difficulty ?? '',
      tags: raw.tags ?? [],
      solution: raw.solution ?? '',
      ...restRaw,
    };
  });
}
// Fields recomputed from the current questions (the "↻ Recalculate" button and
// the initial derive share these), kept separate from the manual/id-derived ones.
function computeQuestionDerived(sections) {
  const bySubject = new Map();
  for (const s of sections) {
    if (!s.subject_id) continue;
    bySubject.set(s.subject_id, (bySubject.get(s.subject_id) || 0) + 1);
  }
  const subjects = [{ subject_name: { en: 'Full Test', hi: 'संपूर्ण परीक्षा' }, subject_code: 'full_test', total_questions: sections.length }];
  for (const [code, count] of bySubject) {
    const known = subjectDisplayName(code);
    subjects.push({ subject_name: known || { en: code, hi: '' }, subject_code: code, total_questions: count });
  }
  // difficulty from each question's `difficulty` key; if NONE has one, all null.
  const dist = { easy: 0, moderate: 0, hard: 0 }; let anyDiff = false;
  for (const s of sections) {
    const d = (s.difficulty || '').toLowerCase();
    if (d && dist[d] != null) { dist[d]++; anyDiff = true; }
  }
  const difficulty_distribution = anyDiff ? dist : { easy: null, moderate: null, hard: null };
  return { total_questions: sections.length, subjects, option_format: ['A', 'B', 'C', 'D'], difficulty_distribution };
}
const DISPLAY_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function formatDisplayDate(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || ''); if (!m) return '';
  return `${parseInt(m[3], 10)} ${DISPLAY_MONTHS[parseInt(m[2], 10) - 1]} ${m[1]}`;
}
function buildDisplayName(examName, cenYear, isoDate, shift) {
  const left = [examName, cenYear].filter(Boolean).join(' ');
  return [left, formatDisplayDate(isoDate), shift].filter(Boolean).join(' | ');
}
// Full exam_info, derived on a fresh run. The per-question `id` (from the English
// JSON) is the primary source; the PDF cover-page header fills any gaps.
function deriveExamInfo(sections) {
  const h = S.examHeader || {};
  const firstId = (sections.find((s) => s.id) || {}).id || '';
  const idp = parseExamId(firstId);
  const pick = (...v) => v.find((x) => x != null && x !== '') ?? '';
  const languages = S.bilingual ? ['en', 'hi'] : (S.files.hi && !S.files.en && !S.enJsonUsed ? ['hi'] : ['en']);
  const cen_number = pick(idp.cen_number, h.cen_number);
  const cenYear = (cen_number.match(/\/(\d{4})/) || [])[1] || '';
  const date = pick(idp.date, h.date);
  const shift = pick(idp.shift, h.shift);
  const exam_name = pick(idp.exam_name, h.exam_name);
  const isRRB = /rrb|railway/i.test(exam_name) || /rrb/i.test(firstId);
  const now = new Date().toISOString();
  return {
    exam_id: idp.exam_id || '',
    exam_display_name: buildDisplayName(exam_name, cenYear, date, shift),
    paper_name: idp.paper_name || h.paper_name || { label: '', value: '' },
    paper_language: languages.length > 1 ? 'Bilingual' : (languages[0] === 'hi' ? 'Hindi' : 'English'),
    exam_name,
    short_name: exam_name,
    cen_number,
    conducting_body: pick(h.conducting_body, isRRB ? 'Railway Recruitment Board' : ''),
    conducting_body_short: pick(h.conducting_body_short, isRRB ? 'RRB' : ''),
    languages,
    stage: pick(h.stage),
    level: pick(h.level),
    date,
    year: pick(idp.year, h.year, (date.match(/^(\d{4})/) || [])[1]),
    test_time: '',                       // kept blank on purpose — fill in the form
    shift,
    duration_minutes: h.duration_minutes ?? null,
    marking_scheme: (h.marking_scheme && h.marking_scheme.correct != null) ? h.marking_scheme : { correct: null, incorrect: null, unattempted: null },
    ...computeQuestionDerived(sections),
    created_at: now,
    updated_at: now,
  };
}
function buildFinalFormat() {
  const sections = buildSections();
  if (!S.examInfo) S.examInfo = deriveExamInfo(sections);
  const exam_info = { ...S.examInfo, updated_at: new Date().toISOString() };
  return [{ exam_info, sections }];
}

// ------------------------ editable exam_info form ----------------------
const EXAMINFO_FIELDS = [
  ['exam_id', 'Exam ID', 'text'],
  ['exam_display_name', 'Display name', 'text'],
  ['paper_name.label', 'Paper label', 'text'],
  ['paper_name.value', 'Paper value', 'text'],
  ['paper_language', 'Paper language', 'text'],
  ['exam_name', 'Exam name', 'text'],
  ['short_name', 'Short name', 'text'],
  ['cen_number', 'CEN number', 'text'],
  ['conducting_body', 'Conducting body', 'text'],
  ['conducting_body_short', 'Body (short)', 'text'],
  ['languages', 'Languages (comma-sep)', 'text'],
  ['stage', 'Stage', 'text'],
  ['level', 'Level', 'text'],
  ['date', 'Date (YYYY-MM-DD)', 'text'],
  ['year', 'Year', 'text'],
  ['test_time', 'Test time', 'text'],
  ['shift', 'Shift', 'text'],
  ['duration_minutes', 'Duration (min)', 'number'],
  ['total_questions', 'Total questions', 'number'],
  ['marking_scheme.correct', 'Mark · correct', 'number'],
  ['marking_scheme.incorrect', 'Mark · incorrect', 'number'],
  ['marking_scheme.unattempted', 'Mark · unattempted', 'number'],
  ['difficulty_distribution.easy', 'Difficulty · easy', 'number'],
  ['difficulty_distribution.moderate', 'Difficulty · moderate', 'number'],
  ['difficulty_distribution.hard', 'Difficulty · hard', 'number'],
];
function getPath(obj, path) { return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj); }
function setPath(obj, path, val) {
  const keys = path.split('.'); let o = obj;
  for (let i = 0; i < keys.length - 1; i++) { if (o[keys[i]] == null || typeof o[keys[i]] !== 'object') o[keys[i]] = {}; o = o[keys[i]]; }
  o[keys[keys.length - 1]] = val;
}
function eiDisplay(path) {
  if (path === 'languages') return (S.examInfo.languages || []).join(', ');
  const v = getPath(S.examInfo, path);
  return v == null ? '' : String(v);
}
function eiSet(path, raw, type) {
  if (path === 'languages') { setPath(S.examInfo, 'languages', raw.split(/[,\s]+/).map((s) => s.trim()).filter(Boolean)); return; }
  const val = type === 'number' ? (raw.trim() === '' ? null : Number(raw)) : raw;
  setPath(S.examInfo, path, val);
}
function renderExamInfo() {
  updatePageTitle();
  const wrap = $('#examinfo-form'); if (!wrap) return;
  wrap.innerHTML = '';
  if (!S.examInfo) return;
  const grid = el('div', 'ei-grid');
  for (const [path, label, type] of EXAMINFO_FIELDS) {
    const field = el('label', 'ei-field');
    field.appendChild(el('span', 'ei-label', esc(label)));
    const input = el('input', 'ei-input');
    input.type = type === 'number' ? 'number' : 'text';
    if (type === 'number') input.step = 'any';
    input.value = eiDisplay(path);
    input.addEventListener('input', () => { eiSet(path, input.value, type); updateExport(); });
    field.appendChild(input);
    grid.appendChild(field);
  }
  wrap.appendChild(grid);
  wrap.appendChild(renderSubjectsEditor());
}
function renderSubjectsEditor() {
  const box = el('div', 'ei-subjects');
  box.appendChild(el('div', 'ei-subj-title', 'Subjects'));
  const head = el('div', 'ei-subj-row head');
  for (const t of ['Name (en)', 'Name (hi)', 'Code', 'Qs']) head.appendChild(el('span', 'ei-subj-h', t));
  box.appendChild(head);
  for (const sub of (S.examInfo.subjects || [])) {
    const row = el('div', 'ei-subj-row');
    const mk = (val, on, type) => {
      const inp = el('input', 'ei-input'); inp.type = type || 'text';
      if (type === 'number') inp.step = '1';
      inp.value = val == null ? '' : String(val);
      inp.addEventListener('input', () => { on(inp.value); updateExport(); });
      row.appendChild(inp);
    };
    mk(sub.subject_name?.en, (v) => { sub.subject_name = { ...(sub.subject_name || {}), en: v }; });
    mk(sub.subject_name?.hi, (v) => { sub.subject_name = { ...(sub.subject_name || {}), hi: v }; });
    // Subject code — editing it re-points every question that used the old code
    // to the new one (keeping the per-question subject_id dropdowns in sync).
    const codeInp = el('input', 'ei-input'); codeInp.value = sub.subject_code || '';
    codeInp.dataset.prev = sub.subject_code || '';
    codeInp.addEventListener('input', () => { sub.subject_code = codeInp.value; updateExport(); });
    codeInp.addEventListener('change', () => {
      const prev = codeInp.dataset.prev, next = codeInp.value.trim();
      if (prev && next && prev !== next) {
        for (const q of (S.en?.questions || [])) if (effectiveSubjectId(q) === prev) q.subjectId = next;
      }
      codeInp.dataset.prev = next;
      renderReview();          // refresh per-question dropdowns (options + selection)
      updateExport();
    });
    row.appendChild(codeInp);
    mk(sub.total_questions, (v) => { sub.total_questions = v.trim() === '' ? null : Number(v); }, 'number');
    box.appendChild(row);
  }
  return box;
}
function recalcExamInfo() {
  if (!S.examInfo) return;
  Object.assign(S.examInfo, computeQuestionDerived(buildSections()));
  renderExamInfo(); updateExport();
}
// Lighter-weight than recalcExamInfo(): refreshes each existing subject row's
// `total_questions` count from the current per-question subject_id values,
// without rebuilding/reordering the subjects list itself (so a subject that
// drops to 0 questions keeps its row instead of disappearing mid-edit).
function updateSubjectCounts() {
  if (!S.examInfo || !S.examInfo.subjects) return;
  const fresh = computeQuestionDerived(buildSections());
  const freshByCode = new Map(fresh.subjects.map((s) => [s.subject_code, s.total_questions]));
  for (const sub of S.examInfo.subjects) sub.total_questions = freshByCode.get(sub.subject_code) || 0;
  S.examInfo.total_questions = fresh.total_questions;
}
$('#btn-recalc').addEventListener('click', recalcExamInfo);
// Re-export in the caller's original JSON schema (whatever extra fields their
// question objects had — id, q_number, subject_id, …) with `question`/`options`
// reflecting any manual edits made in review, plus a `correct_answer` (the
// correct option's exact text) filled in from the PDF colour scan.
function buildEnglishRawSchema() {
  return S.en.questions.map((q) => ({
    ...(q.raw || {}),
    question: q.question,
    options: ['A', 'B', 'C', 'D'].map((L) => q.options[L]),
    correct_answer: q.correct ? q.options[q.correct] : '',
  }));
}
function langJson(list) {
  return { meta: { generator: 'exam-json-tool', createdAt: new Date().toISOString(), count: list.length },
    questions: list.map((q, i) => ({ id: i + 1, section: q.section || null, ...pack(q), needsReview: !!q.needsReview })) };
}
function updateExport() { $('#preview').value = JSON.stringify(buildFinalFormat(), null, 2); scheduleSave(); updatePageTitle(); }

// Reflects the exam's Display name (exam_info.exam_display_name) at the top of
// the page — in the <h1> badge and the browser tab title — once data is
// present (freshly derived, edited, or restored from a prior session).
function updatePageTitle() {
  const badge = $('#exam-name-badge');
  const name = S.examInfo && S.examInfo.exam_display_name;
  if (badge) {
    badge.textContent = name || '';
    badge.classList.toggle('hidden', !name);
  }
  document.title = name ? `${name} — Bilingual Exam PDF → JSON` : 'Bilingual Exam PDF → JSON';
}

function download(name, obj) {
  const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' });
  const a = el('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
const base = () => (S.files.en?.name || S.files.hi?.name || S.savedBase || 'exam').replace(/\.(pdf|json)$/i, '');
// The exam-format filename = the English PDF's name minus its language suffix
// (" en" / " english" / " hi" / " hindi") and extension, + ".json".
function exportFileName() {
  const b = (S.files.en?.name || S.files.hi?.name || S.savedBase || 'exam').replace(/\.(pdf|json)$/i, '');
  return (b.replace(/[\s_-]+(english|hindi|en|hi)$/i, '').trim() || 'exam') + '.json';
}
function setExportMsg(msg, warn) {
  const n = $('#export-msg'); if (!n) return;
  n.textContent = msg || ''; n.classList.toggle('warn', !!warn);
}
// Show which folder exports go into (the handle only exposes its last segment).
function updateFolderLabel() {
  const n = $('#folder-name'); if (!n) return;
  n.textContent = S.baseDir ? S.baseDir.name : "not set — you'll pick it on first export";
  const btn = $('#btn-folder'); if (btn) btn.classList.toggle('hidden', !('showDirectoryPicker' in window));
}
// Explicitly pick a new save folder (the "Change…" button), replacing any
// remembered one. Always opens the picker.
async function chooseBaseDir() {
  if (!('showDirectoryPicker' in window)) { setExportMsg('This browser can\'t choose a folder — use Chrome or Edge.', true); return; }
  try {
    const handle = await window.showDirectoryPicker({ mode: 'readwrite', id: 'exam-json-final' });
    S.baseDir = handle;
    try { await idbPut('baseDir', handle); } catch {}
    updateFolderLabel();
    setExportMsg(`Save folder set to "${handle.name}". Exports go directly into this folder.`);
  } catch (e) { if (e && e.name !== 'AbortError') { console.error(e); setExportMsg('Folder pick failed: ' + (e && e.message), true); } }
}

// Get (and remember) the folder exports are saved into. The handle is
// cached in IndexedDB so it's picked only once; permission is re-checked each run.
async function getBaseDirHandle() {
  if (S.baseDir) {
    let perm = await S.baseDir.queryPermission({ mode: 'readwrite' });
    if (perm !== 'granted') perm = await S.baseDir.requestPermission({ mode: 'readwrite' });
    if (perm === 'granted') return S.baseDir;
  }
  const handle = await window.showDirectoryPicker({ mode: 'readwrite', id: 'exam-json-final' });
  S.baseDir = handle;
  try { await idbPut('baseDir', handle); } catch {}
  return handle;
}
// Save the exam-format JSON directly into the picked folder. Falls back to a
// plain download when the File System Access API isn't available (Firefox/Safari).
async function saveExamJson(obj) {
  const fileName = exportFileName();
  if (!('showDirectoryPicker' in window)) {
    download(fileName, obj);
    setExportMsg(`Saved "${fileName}" to Downloads. Auto-foldering needs Chrome/Edge.`, true);
    return;
  }
  let dir;
  try { dir = await getBaseDirHandle(); }
  catch (e) { if (e && e.name === 'AbortError') return; console.error(e); setExportMsg('Folder pick failed: ' + (e && e.message), true); return; }
  if (!dir) return;
  updateFolderLabel();
  try {
    const fh = await dir.getFileHandle(fileName, { create: true });
    const w = await fh.createWritable();
    await w.write(JSON.stringify(obj, null, 2));
    await w.close();
    setExportMsg(`✓ Saved "${fileName}" to ${dir.name}`);
  } catch (e) {
    console.error(e);
    download(fileName, obj);
    setExportMsg(`Couldn't write to the folder (${e && e.message}). Saved "${fileName}" to Downloads instead.`, true);
  }
}
$('#btn-json').addEventListener('click', () => saveExamJson(buildFinalFormat()));
$('#btn-json-en').addEventListener('click', () => S.en && download(base() + '.english.json', langJson(S.en.questions)));
$('#btn-json-en-raw').addEventListener('click', () => S.enJsonUsed && download(base() + '.english.answered.json', buildEnglishRawSchema()));
$('#btn-json-hi').addEventListener('click', () => S.hi && download(base() + '.hindi.json', langJson(S.hi.questions)));
$('#btn-copy').addEventListener('click', async () => {
  await navigator.clipboard.writeText($('#preview').value);
  $('#btn-copy').textContent = 'Copied!'; setTimeout(() => ($('#btn-copy').textContent = 'Copy JSON'), 1200);
});

// ---------------------- LLM extraction prompts (copy-to-clipboard) ---------------------
const PROMPT_HINDI_EXTRACTION = `You are extracting questions from a Hindi RRB exam answer-key PDF into JSON.

Go through the PDF in order, from the first question to the last. For EVERY
question, output one JSON object with exactly these two fields:

  - "question": the full question text in Hindi, exactly as printed. Keep any
    English words/glosses shown in parentheses, e.g. "निषेचन (Fertilisation)".
    Do NOT include the "Q.1" / "प्र.1" question-number marker.
  - "options": an array of EXACTLY 4 strings — the four options in the printed
    top-to-bottom order (A, B, C, D). Include ONLY the option text; do NOT
    include the "A." / "B." letter labels, the tick/cross icons, or any colour.

Maths & formulae:
  - Represent maths, chemical formulae, fractions, powers, roots, symbols, etc.
    using real Unicode (UTF-8) characters wherever possible — e.g. ½, x², √, ×,
    ÷, →, °, H₂O, CO₂, 14.28%, a/b.

  - Never render a formula as an image reference or as garbled text.

Hard rules:
  - Output ONLY a JSON array. No prose, no markdown, no \`\`\` fences.
  - One object per question, in the SAME order they appear in the PDF. Do not
    sort, renumber, deduplicate, or reorder the options.
  - Do NOT include the correct answer, the "Ans" label, "Question ID",
    "Option N ID", "Question Type", "Status", or "Chosen Option" — ignore that
    metadata table entirely.
  - Do NOT translate anything. Preserve the Devanagari text as UTF-8.
  - Every question must have exactly 4 options. If a question or option is an
    image/figure with no readable text, use an empty string "" for it rather
    than guessing.

Output shape:
[
  { "question": "…", "options": ["…", "…", "…", "…"] },
  { "question": "…", "options": ["…", "…", "…", "…"] }
]

Note: dont change any thing in question and option. give as it is written in
the pdf.`;

const PROMPT_DIFFICULTY_TAGS = `For this pdf give me json of format:
[
  {
    "id": "…",
    "difficulty": "", "tags": []
  }
]

Go through the PDF in order, from the first question to the last, and emit one
object per question.

  - "id": start from "rrb_group_d_cbt_2025_12_05_shift_2_cen_08_2024_q1"
    and increment only the trailing question number per question, in PDF
    order (…_q1, …_q2, …_q3, …). Swap the date/shift/CEN segment for whatever
    exam this PDF actually is.
  - "difficulty": one of "easy", "moderate", "hard".
  - "tags": an array of relevant topic tags for the question.

Output ONLY a JSON array. No prose, no markdown, no \`\`\` fences.`;

const PROMPT_TABLE_FORMAT = `{
  "type": "table",
  "value": {
    "headers": [
      {
        "en": "Epithelial Tissue",
        "hi": "उपकला ऊतक"
      },
      {
        "en": "Location",
        "hi": "स्थान"
      }
    ],
    "rows": [
      {
        "col_1": {
          "en": "I. Cuboidal Epithelium",
          "hi": "I. घनाकार उपकला"
        },
        "col_2": {
          "en": "A. Lining of intestine",
          "hi": "A. आंत की परत"
        }
      },
      {
        "col_1": {
          "en": "II. Columnar Epithelium",
          "hi": "II. स्तंभकार उपकला"
        },
        "col_2": {
          "en": "B. Skin",
          "hi": "B. त्वचा"
        }
      },
      {
        "col_1": {
          "en": "III. Squamous Epithelium",
          "hi": "III. शल्की उपकला"
        },
        "col_2": {
          "en": "C. Lining of kidney tubules",
          "hi": "C. वृक्क नलिकाओं की परत"
        }
      }
    ]
  }
}`;

function wireCopyPromptBtn(id, text, label) {
  const btn = $(id);
  btn.addEventListener('click', async () => {
    await navigator.clipboard.writeText(text);
    btn.textContent = '✓ Copied!';
    setTimeout(() => (btn.textContent = label), 1200);
  });
}
wireCopyPromptBtn('#btn-copy-prompt-hi', PROMPT_HINDI_EXTRACTION, '📋 Copy Hindi extraction prompt');
wireCopyPromptBtn('#btn-copy-prompt-tags', PROMPT_DIFFICULTY_TAGS, '📋 Copy difficulty & tags prompt');
wireCopyPromptBtn('#btn-copy-prompt-table', PROMPT_TABLE_FORMAT, '📋 Copy table format');

// ---------------------- jump navigation (last-worked bookmark + back-to-top) ----------------------
$('#btn-jump-last-worked').addEventListener('click', jumpToLastWorked);
const btnJumpTop = $('#btn-jump-top');
btnJumpTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
window.addEventListener('scroll', () => btnJumpTop.classList.toggle('hidden', window.scrollY < 400));

// ---------------------- auto-save / restore (IndexedDB) ---------------------
// The whole review session is kept in the browser so closing the tab and
// reopening the app restores exactly where you left off — no re-running the
// PDFs. Page images can be several MB (past localStorage's ~5MB cap), so we use
// IndexedDB. Two records: 'model' (light: text/edits/matches, re-saved on every
// edit) and 'images' (heavy: page JPEGs, written once per run). "Finish & clear"
// wipes both. Everything is per-browser and never leaves the machine.
const DB_NAME = 'exam-json-tool', STORE = 'session';
function openDB() {
  return new Promise((res, rej) => {
    const r = indexedDB.open(DB_NAME, 1);
    r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains(STORE)) r.result.createObjectStore(STORE); };
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}
async function idbPut(key, val) {
  const db = await openDB();
  return new Promise((res, rej) => {
    const tx = db.transaction(STORE, 'readwrite');
    tx.objectStore(STORE).put(val, key);
    tx.oncomplete = () => { db.close(); res(); };
    tx.onerror = () => { db.close(); rej(tx.error); };
  });
}
async function idbGet(key) {
  const db = await openDB();
  return new Promise((res, rej) => {
    const tx = db.transaction(STORE, 'readonly');
    const rq = tx.objectStore(STORE).get(key);
    rq.onsuccess = () => { db.close(); res(rq.result); };
    rq.onerror = () => { db.close(); rej(rq.error); };
  });
}
async function idbDel(key) {
  const db = await openDB();
  return new Promise((res, rej) => {
    const tx = db.transaction(STORE, 'readwrite');
    tx.objectStore(STORE).delete(key);
    tx.oncomplete = () => { db.close(); res(); };
    tx.onerror = () => { db.close(); rej(tx.error); };
  });
}

const MODEL_FIELDS = ['en', 'hi', 'map', 'score', 'alt', 'bilingual', 'enJsonUsed', 'examHeader', 'examInfo', 'jsonText', 'savedBase', 'showPdf', 'pdfZoom', 'lastWorked'];
function collectModel() {
  const m = { _v: 1, savedAt: Date.now() };
  for (const k of MODEL_FIELDS) m[k] = S[k];
  return m;
}
function setSaveStatus(s) {
  const n = $('#save-status'); if (!n) return;
  n.className = 'save-status ' + (s || '');
  n.textContent = s === 'saving' ? 'saving…' : s === 'saved' ? '✓ auto-saved' : s === 'error' ? '⚠ save failed' : '';
}
let saveTimer = null;
function scheduleSave() {
  if (!S.en) return;                 // nothing to save yet
  setSaveStatus('saving');
  clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    try { await idbPut('model', collectModel()); setSaveStatus('saved'); }
    catch (e) { console.warn('auto-save failed', e); setSaveStatus('error'); }
  }, 600);
}
async function persistImages() {
  try { await idbPut('images', { enImages: S.enImages, hiImages: S.hiImages }); }
  catch (e) { console.warn('could not store page images (quota?) — edits still auto-save', e); }
}

function showRestoredBanner(ts) {
  const b = $('#restored-banner'); if (!b) return;
  const when = ts ? new Date(ts).toLocaleString() : '';
  b.innerHTML = '↩ <b>Restored your last session</b>' + (when ? ` (auto-saved ${esc(when)})` : '') +
    '. Keep editing — changes save automatically. Click <b>✓ Finish &amp; clear</b> when you\'re done to start fresh next time.';
  b.classList.remove('hidden');
}
function hideRestoredBanner() { const b = $('#restored-banner'); if (b) b.classList.add('hidden'); }

async function tryRestore() {
  let model;
  try { model = await idbGet('model'); } catch { return; }
  if (!model || !model.en || !model.en.questions || !model.en.questions.length) return;
  for (const k of MODEL_FIELDS) if (k in model) S[k] = model[k];
  let images = null;
  try { images = await idbGet('images'); } catch {}
  S.enImages = (images && images.enImages) || [];
  S.hiImages = (images && images.hiImages) || [];
  S.imgCache.clear(); S.undoStack = [];
  // reflect restored state in the input controls
  $('#json-en').value = S.jsonText.en || '';
  $('#json-hi').value = S.jsonText.hi || '';
  $('#opt-showpdf').checked = !!S.showPdf;
  document.getElementById('pdf-zoom-wrap').classList.toggle('hidden', !S.showPdf);
  $('#pdf-zoom').value = S.pdfZoom || 1;
  $('#btn-json-en-raw').classList.toggle('hidden', !S.enJsonUsed);
  renderReview();
  renderExamInfo();
  $('#step-review').classList.remove('hidden');
  $('#step-examinfo').classList.remove('hidden');
  $('#step-export').classList.remove('hidden');
  $('#preview').value = JSON.stringify(buildFinalFormat(), null, 2);  // don't re-trigger a save
  setSaveStatus('saved');
  showRestoredBanner(model.savedAt);
}

async function finish() {
  if (S.en && !confirm('Finish and clear the saved session? Download your JSON first — this removes the current paper from the app so next time starts fresh.')) return;
  try { await idbDel('model'); await idbDel('images'); } catch (e) { console.warn('clear failed', e); }
  clearTimeout(saveTimer);
  // reset in-memory state
  S.en = null; S.hi = null; S.map = []; S.score = []; S.alt = [];
  S.bilingual = true; S.enImages = []; S.hiImages = []; S.imgCache.clear();
  S.undoStack = []; S.enJsonUsed = false; S.examHeader = null; S.examInfo = null; S.savedBase = '';
  S.files = { en: null, hi: null }; S.jsonText = { en: '', hi: '' };
  // reset the UI back to the input step
  $('#rows').innerHTML = ''; $('#unmatched-hi').innerHTML = ''; $('#examinfo-form').innerHTML = '';
  $('#step-review').classList.add('hidden'); $('#step-examinfo').classList.add('hidden'); $('#step-export').classList.add('hidden');
  $('#json-en').value = ''; $('#json-hi').value = '';
  for (const id of ['#json-en', '#json-hi']) $(id).classList.remove('set', 'bad');
  $('#name-en').textContent = 'click or drop file…'; $('#name-hi').textContent = 'click or drop file…';
  $('#drop-en').classList.remove('set'); $('#drop-hi').classList.remove('set');
  $('#file-en').value = ''; $('#file-hi').value = '';
  prog.classList.add('hidden'); prog.innerHTML = '';
  hideRestoredBanner(); setSaveStatus(''); updateRunEnabled();
  $('#step-input').scrollIntoView({ behavior: 'smooth' });
}
$('#btn-finish').addEventListener('click', finish);

// Load the remembered save folder (if the user picked one before) so the
// exam-format save doesn't re-prompt every time. Kept across papers —
// "Finish & clear" does NOT delete it.
async function initBaseDir() { try { S.baseDir = (await idbGet('baseDir')) || null; } catch { S.baseDir = null; } updateFolderLabel(); }
$('#btn-folder').addEventListener('click', chooseBaseDir);
initBaseDir();

tryRestore();
