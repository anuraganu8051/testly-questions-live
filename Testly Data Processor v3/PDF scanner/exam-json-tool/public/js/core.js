/*
 * core.js — environment-agnostic extraction & matching logic.
 *
 * No DOM, no Node APIs. Works on:
 *   - an "image" object shaped like { width, height, data } where `data` is
 *     RGBA bytes (browser ImageData OR Node pngjs).
 *   - OCR "lines": [{ text, bbox:{x0,y0,x1,y1}, conf }]
 *
 * Strategy (language-independent):
 *   Answer keys encode the correct option as COLOR (green = correct, red =
 *   wrong) and lay options out top-to-bottom as A,B,C,D. OCR mangles the
 *   option letters (esp. Hindi: B->8, C->., D->0) and the "Q.N" marker, so we
 *   DO NOT trust OCR for structure. Instead:
 *     - question text  = neutral (black) lines
 *     - option lines   = coloured (green/red) lines, grouped in 4s
 *     - correct answer = whichever option line is green
 *     - option letter  = positional (1st=A, 2nd=B, 3rd=C, 4th=D)
 */

// ----------------------------- colour -------------------------------------

// Classify the dominant chromatic colour inside a bbox of an RGBA image.
// Returns { green, red, chroma, color:'green'|'red'|'neutral' }.
export function regionColor(img, bbox, opts = {}) {
  const { width, height, data } = img;
  let x0 = Math.max(0, bbox.x0 | 0);
  let y0 = Math.max(0, bbox.y0 | 0);
  let x1 = Math.min(width, bbox.x1 | 0);
  let y1 = Math.min(height, bbox.y1 | 0);
  let green = 0, red = 0, chroma = 0;
  const area = (x1 - x0) * (y1 - y0);
  // Huge regions (e.g. a full-width section-header box) are never options —
  // treat as neutral and skip the expensive scan.
  if (area <= 0 || area > 400000) return { green, red, chroma, color: 'neutral' };
  for (let y = y0; y < y1; y++) {
    let i = (width * y + x0) << 2;
    for (let x = x0; x < x1; x++, i += 4) {
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      if (mx - mn < 40) continue;            // gray/black/white text
      if (mx > 245 && mn > 200) continue;    // near-white
      chroma++;
      if (g >= r && g >= b && (g - r) > 25) green++;
      else if (r > g && r > b && (r - g) > 40 && (r - b) > 40) red++;
    }
  }
  let color = 'neutral';
  const total = green + red;
  if (total > 20) color = green > red ? 'green' : 'red';
  return { green, red, chroma, color };
}

// ----------------------------- text utils ---------------------------------

const SECTION_KEYWORDS = [
  'General Science',
  'Mathematics',
  'General Intelligence and Reasoning',
  'General Intelligence & Reasoning',
  'General Intelligence',
  'General Awareness and Current Affairs',
  'General Awareness on Current Affairs',
  'General Awareness',
  'Reasoning',
];

// Detect a section header line. Returns canonical section name or null.
export function detectSection(text) {
  const t = text.replace(/\s+/g, ' ').trim();
  // Explicit "Section :" prefix
  const m = t.match(/section\s*[:.\-]?\s*(.+)$/i);
  const probe = (m ? m[1] : t);
  for (const kw of SECTION_KEYWORDS) {
    if (probe.toLowerCase().includes(kw.toLowerCase())) return kw;
  }
  // A short line that IS just a known section (OCR may drop the word "Section")
  if (/^[=:\-\s]*/.test(t)) {
    for (const kw of SECTION_KEYWORDS) {
      if (t.toLowerCase().includes(kw.toLowerCase())) return kw;
    }
  }
  return null;
}

const DEVANAGARI = /[ऀ-ॿ]/;

// Strip the leading answer-icon / "Ans" / option-letter junk that OCR leaves
// before the actual option text. The icon (green tick / red X) OCRs as
// unpredictable garbage ("2X", "pA", "oF", "«”", "ब#", ...) that a simple
// prefix regex can't catch, so we anchor on script instead:
//   - Hindi option -> real content starts at the first Devanagari char.
//   - English option -> cut through the "A-D" letter marker.
// e.g. "Ans 2X A. Safe disposal" -> "Safe disposal"
//      "oF 0. क्लोर (Chlor-alkali)" -> "क्लोर (Chlor-alkali)"
export function cleanOptionText(text) {
  let t = text.replace(/\s+/g, ' ').trim();
  t = t.replace(/^ans\b[:.\s]*/i, '');
  if (DEVANAGARI.test(t)) {
    // Hindi: drop everything before the first Devanagari character, but keep a
    // leading "(" if an English gloss precedes the Devanagari (rare).
    const idx = t.search(DEVANAGARI);
    if (idx > 0) t = t.slice(idx);
    return t.trim();
  }
  // English: remove leading icon garbage then the option letter marker.
  // Find an "A-D" followed by . or ) within the first ~12 chars.
  const mk = t.slice(0, 14).match(/[A-D]\s*[.)]\s*/);
  if (mk) {
    t = t.slice(t.indexOf(mk[0]) + mk[0].length);
  } else {
    // no punctuated marker (e.g. "2X A 12%"): drop leading junk up to a lone
    // "A-D" + space that precedes a digit or "(".
    t = t.replace(/^.{0,8}?\b[A-D]\s+(?=[0-9(])/, '');
    // otherwise strip a short leading non-word icon blob
    t = t.replace(/^[^A-Za-z(]{0,6}/, '');
  }
  return t.trim();
}

// Is this line the "Ans" label / a question-number marker (structural noise)?
export function looksLikeQuestionMarker(text) {
  return /^\s*[Q0O][.\s]*\d/.test(text) || /^\s*Q\s*\d/.test(text) ||
         /^\s*\d{1,3}\s*[.)]/.test(text);
}

// Strip a leading "Q.N" / "0.N" marker from question text.
export function stripQMarker(text) {
  return text
    .replace(/^\s*(?:Q|0|O)\s*[.．]?\s*\d{1,3}\s*[.)]?\s*/i, '')
    .replace(/^\s*\d{1,3}\s*[.)]\s*/, '')
    .trim();
}

// Page-furniture filter: logo / store badge / watermark lines to ignore.
function isFurniture(line, imgHeight) {
  const t = line.text.toLowerCase();
  if (/adda\s*247|add\s*a?l?247|google\s*play|get it on/.test(t)) return true;
  // top header band
  if (line.bbox.y1 < 130) return true;
  return false;
}

// ----------------------------- extraction ---------------------------------

/*
 * pages: [{ img, lines:[{text,bbox,conf}] }]  (in reading order)
 * returns: { questions:[{ srcNo, section, question, options:{A,B,C,D},
 *                         correct, needsReview, notes, page }], sections:[...] }
 */
// A real content page has answer options: it contains "Ans" labels and/or
// "Q.N" markers. Ads / cover / promo pages don't — skip them so their coloured
// promo text can't pollute option grouping.
export function isContentPage(pg) {
  let ans = 0, qmark = 0;
  for (const l of pg.lines) {
    if (/\bans\b/i.test(l.text)) ans++;
    if (looksLikeQuestionMarker(l.text)) qmark++;
  }
  return ans >= 2 || qmark >= 2;
}

export function extractQuestions(pages, opts = {}) {
  pages = pages.filter(isContentPage);
  // Flatten to a global, ordered line stream, each line tagged with its page.
  const stream = [];
  pages.forEach((pg, pi) => {
    const sorted = [...pg.lines].sort((a, b) => a.bbox.y0 - b.bbox.y0);
    for (const l of sorted) {
      if (isFurniture(l, pg.img ? pg.img.height : 3000)) continue;
      // Use precomputed colour (browser computes it per-page then frees the
      // canvas); otherwise sample from the page image (Node tests).
      const col = l.color || regionColor(pg.img, l.bbox).color;
      stream.push({ ...l, page: pi, color: col });
    }
  });

  const questions = [];
  let section = opts.defaultSection || null;
  let pendingText = [];       // neutral lines accumulating question text
  let optionGroup = [];       // consecutive coloured lines
  let srcCounter = 0;
  let bodyStarted = false;    // ignore page-1 header/emblem before first section/Q

  function flush() {
    if (optionGroup.length === 0) return;
    srcCounter++;
    const qtext = structureQuestionText(stripQMarker(pendingText.map(s => s.text).join(' ').replace(/\s+/g, ' ').trim()));
    // Split option group into options. Normal case: exactly 4 coloured lines.
    // If more, coalesce continuation lines (those without an icon at far left)
    // into the previous option.
    const opts4 = splitOptions(optionGroup);
    const letters = ['A', 'B', 'C', 'D'];
    const options = {};
    let correct = null;
    const notes = [];
    opts4.forEach((grp, idx) => {
      if (idx > 3) { notes.push('extra option line(s)'); return; }
      const L = letters[idx];
      options[L] = grp.map(g => cleanOptionText(g.text)).join(' ').trim();
      if (grp.some(g => g.color === 'green')) correct = L;
    });
    for (let i = opts4.length; i < 4; i++) options[letters[i]] = '';
    const needsReview = opts4.length !== 4 || correct === null ||
                        qtext.length < 3 ||
                        Object.values(options).some(v => !v);
    // region spanning question text + options, for the side-by-side PDF viewer
    const spanLines = pendingText.concat(optionGroup);
    const region = {
      page: optionGroup[0].page,
      y0: Math.min(...spanLines.map(l => l.bbox.y0)),
      y1: Math.max(...spanLines.map(l => l.bbox.y1)),
      x0: Math.min(...spanLines.map(l => l.bbox.x0)),
      x1: Math.max(...spanLines.map(l => l.bbox.x1)),
    };
    questions.push({
      srcNo: srcCounter,
      section,
      question: qtext,
      options,
      correct,
      needsReview,
      notes,
      page: optionGroup[0].page,
      region,
    });
    pendingText = [];
    optionGroup = [];
  }

  for (const line of stream) {
    const isColored = line.color === 'green' || line.color === 'red';
    const sec = !isColored ? detectSection(line.text) : null;

    // Ignore everything until the document body starts (first section header or
    // first genuine "Q.N" marker line). Removes page-1 emblem/logo colour noise.
    if (!bodyStarted) {
      if (sec) { section = sec; bodyStarted = true; pendingText = []; }
      else if (looksLikeQuestionMarker(line.text) && !isColored) {
        bodyStarted = true; pendingText = [line];
      }
      continue;
    }

    if (isColored) {
      optionGroup.push(line);
      continue;
    }
    // neutral line: options (if any) have ended -> finalise the question first.
    if (optionGroup.length > 0) flush();
    if (sec) {
      // section header between questions
      section = sec;
      pendingText = [];
      continue;
    }
    if (/^\s*ans\s*$/i.test(line.text)) continue; // lone "Ans" label
    pendingText.push(line);
  }
  flush();

  return { questions };
}

function looksLikePureSection(text) {
  return !!detectSection(text) && text.replace(/\s+/g, '').length < 60;
}

// ---------------------- text-layer (embedded) extraction ------------------
//
// The newer RRB answer-key PDFs carry a real embedded text layer, so the
// question/option TEXT and the per-question **Question ID** / per-option
// **Option N ID** can be read exactly — no OCR guessing. We still need the
// rendered page for COLOUR (the text layer has none), which is the only way
// the correct option is encoded (printed green with a tick).
//
// pages: [{ lines:[{ text, bbox:{x0,y0,x1,y1}, color? }], img? , w, h }]
//   `color` may be precomputed (browser samples it per page then frees the
//   canvas); otherwise it's sampled here from `img` (Node tests).
//
// Returns { questions:[ { srcNo, qid, section, question, options:{A,B,C,D},
//   optionIds:{A,B,C,D}, chosen, correct, needsReview, notes, page, region } ] }
// — same shape extractQuestions() yields, plus `qid`/`optionIds`/`chosen`, so
// it's a drop-in replacement for the extraction step.

const RE_QMARK = /^Q\s*[.．]?\s*(\d{1,3})\b\s*(.*)$/s;
const RE_OPTION = /^([A-D])\s*[.)．]\s+([\s\S]*)$/;
const RE_QID = /^Question\s*ID\s*[:：]\s*(\d+)/i;
const RE_OPTID = /^Option\s*(\d)\s*ID\s*[:：]\s*(\d+)/i;
const RE_CHOSEN = /^Chosen\s*Option\s*[:：]\s*([A-D])/i;
const RE_META = /^(Question\s*Type|Question\s*ID|Option\s*\d\s*ID|Status|Chosen\s*Option)\s*[:：]/i;

// Does this page carry the embedded question text (so we can skip OCR)?
export function hasTextLayer(pg) {
  let q = 0, ans = 0;
  for (const l of pg.lines || []) {
    if (RE_QMARK.test(l.text)) q++;
    if (/^Ans\b/i.test(l.text)) ans++;
  }
  return q >= 1 && ans >= 1;
}

// Are ALL these pages text-layer content pages (heuristic used to pick the
// text-layer path over OCR for a whole document)?
export function documentHasTextLayer(pages) {
  const content = (pages || []).filter((p) => (p.lines || []).some((l) => RE_QMARK.test(l.text)));
  return content.length > 0 && content.every(hasTextLayer);
}

export function extractQuestionsFromText(pages, opts = {}) {
  const questions = [];
  let section = opts.defaultSection || null;
  let srcCounter = 0;

  let cur = null;      // current question being assembled
  let phase = 'idle';  // 'q' (question text) | 'opt' | 'meta'
  let curOpt = null;   // current option letter being appended to

  const flush = () => {
    if (!cur) return;
    // finalise options A..D
    const options = {}, optionIds = {};
    let correct = null;
    for (const L of ['A', 'B', 'C', 'D']) {
      const o = cur.opts[L];
      options[L] = o ? o.parts.join(' ').replace(/\s+/g, ' ').trim() : '';
      optionIds[L] = o ? (o.id || '') : '';
      if (o && o.lines.some((ln) => ln.color === 'green')) correct = L;
    }
    const qtext = structureQuestionText(cur.qParts.join(' '));
    // Crop region spans the question + its four options ONLY — deliberately
    // excludes the metadata table (Question ID / Option IDs / Status), which
    // sits to the right of and below the options, so "Show source PDF" shows a
    // tight crop of just the question.
    const spanLines = cur.qLines.concat(...['A', 'B', 'C', 'D'].map((L) => cur.opts[L] ? cur.opts[L].lines : []));
    let region = null;
    if (spanLines.length) {
      region = {
        page: cur.page,
        y0: Math.min(...spanLines.map((l) => l.bbox.y0)),
        y1: Math.max(...spanLines.map((l) => l.bbox.y1)),
        x0: Math.min(...spanLines.map((l) => l.bbox.x0)),
        x1: Math.max(...spanLines.map((l) => l.bbox.x1)),
      };
    }
    const optCount = ['A', 'B', 'C', 'D'].filter((L) => options[L]).length;
    const needsReview = optCount !== 4 || correct === null || qtext.length < 3;
    questions.push({
      srcNo: cur.srcNo,
      qid: cur.qid || '',
      section: cur.section,
      question: qtext,
      options,
      optionIds,
      chosen: cur.chosen || null,
      correct,
      needsReview,
      notes: cur.notes,
      page: cur.page,
      region,
    });
    cur = null; curOpt = null; phase = 'idle';
  };

  pages.forEach((pg, pi) => {
    const sorted = [...(pg.lines || [])].sort((a, b) => (a.bbox.y0 - b.bbox.y0) || (a.bbox.x0 - b.bbox.x0));
    for (const raw of sorted) {
      const line = raw.color != null ? raw : { ...raw, color: (pg.img ? regionColor(pg.img, raw.bbox).color : 'neutral') };
      const text = (line.text || '').replace(/\s+/g, ' ').trim();
      if (!text) continue;

      // Section header (e.g. "Section : Mathematics") — may sit on a non-question
      // page (the first one) or between questions. Finalise the current question
      // and switch section for everything that follows.
      if (/^Section\s*[:：]/i.test(text)) {
        const s = detectSection(text);
        if (s) { flush(); section = s; }
        continue;
      }

      const qm = text.match(RE_QMARK);
      if (qm) {                                   // new question begins
        flush();
        srcCounter++;
        cur = { srcNo: srcCounter, qid: '', section, chosen: null,
                qParts: [], qLines: [], opts: {}, notes: [], page: pi };
        phase = 'q'; curOpt = null;
        if (qm[2] && qm[2].trim()) { cur.qParts.push(qm[2].trim()); cur.qLines.push(line); }
        continue;
      }

      if (!cur) continue;                         // preamble before first question

      if (/^Ans\b/i.test(text) && text.length <= 4) { phase = 'opt'; continue; }

      const om = text.match(RE_OPTION);
      if (om && phase !== 'meta') {
        const L = om[1];
        cur.opts[L] = { parts: om[2].trim() ? [om[2].trim()] : [], lines: [line], id: '' };
        curOpt = L; phase = 'opt';
        continue;
      }

      if (RE_META.test(text)) {
        phase = 'meta'; curOpt = null;
        const qid = text.match(RE_QID); if (qid) cur.qid = qid[1];
        const oid = text.match(RE_OPTID);
        if (oid) { const L = ['A', 'B', 'C', 'D'][(+oid[1]) - 1]; if (L && cur.opts[L]) cur.opts[L].id = oid[2]; }
        const ch = text.match(RE_CHOSEN); if (ch) cur.chosen = ch[1].toUpperCase();
        continue;
      }

      // continuation line (wrapped question text or wrapped option text)
      if (phase === 'q') { cur.qParts.push(text); cur.qLines.push(line); }
      else if (phase === 'opt' && curOpt && cur.opts[curOpt]) { cur.opts[curOpt].parts.push(text); cur.opts[curOpt].lines.push(line); }
    }
  });
  flush();
  return { questions };
}

// Match English and Hindi question lists by their shared Question ID (exact).
// Returns the same pair shape as matchQuestions() so the UI is unchanged.
// English questions whose qid isn't found on the Hindi side are left unmatched
// (score 0) for the caller to fall back on (e.g. lexical matchQuestions()).
export function matchByQuestionId(enList, hiList) {
  const hiByQid = new Map();
  hiList.forEach((h, j) => { if (h.qid) hiByQid.set(String(h.qid), j); });
  const usedHi = new Set();
  const pairs = [];
  enList.forEach((e, i) => {
    let hi = null;
    if (e.qid && hiByQid.has(String(e.qid))) { hi = hiByQid.get(String(e.qid)); usedHi.add(hi); }
    pairs.push({ en: i, hi, score: hi != null ? 100 : 0, lowConfidence: hi == null, alternates: [] });
  });
  hiList.forEach((_, j) => { if (!usedHi.has(j)) pairs.push({ en: null, hi: j, score: 0, lowConfidence: true, alternates: [] }); });
  return pairs;
}

// Reorder a Hindi question's options so each A–D slot holds the option whose
// Option ID matches the English side's same slot. Exact and language-blind:
// the shared Option IDs pin identical options together across the two papers.
// Returns { options, correct, optionIds, reordered:bool }. No-op (reordered:
// false) when either side lacks a full set of option IDs.
export function alignOptionsByOptionId(en, hi) {
  const L = ['A', 'B', 'C', 'D'];
  const enIds = en.optionIds || {}, hiIds = hi.optionIds || {};
  if (L.some((k) => !enIds[k] || !hiIds[k])) return { options: hi.options, correct: hi.correct, optionIds: hiIds, reordered: false };
  const hiById = {};
  for (const k of L) hiById[String(hiIds[k])] = k;
  if (L.some((k) => hiById[String(enIds[k])] == null)) return { options: hi.options, correct: hi.correct, optionIds: hiIds, reordered: false };
  const options = {}, optionIds = {}; let correct = null; let changed = false;
  for (const k of L) {
    const src = hiById[String(enIds[k])];         // hi slot holding the matching option id
    options[k] = hi.options[src];
    optionIds[k] = hiIds[src];
    if (hi.correct === src) correct = k;
    if (src !== k) changed = true;
  }
  return { options, correct, optionIds, reordered: changed };
}

// Split a run of coloured lines into option groups (arrays of lines).
// Heuristic: a new option begins at a line whose left edge is near the run's
// minimum x0 (that's where the tick/X icon sits); lines starting notably
// further right are wrapped continuations of the previous option.
function splitOptions(group) {
  if (group.length <= 4) return group.map(l => [l]);
  const minX = Math.min(...group.map(l => l.bbox.x0));
  const groups = [];
  for (const l of group) {
    const isStart = l.bbox.x0 <= minX + 30 || groups.length === 0;
    if (isStart) groups.push([l]);
    else groups[groups.length - 1].push(l);
  }
  return groups;
}

// Reorder a question's options. `order` is the 4 old option letters in their
// new positions, e.g. ['C','A','D','B'] means new A = old C, new B = old A, …
// The correct answer follows its content to the new slot.
export function reorderOptions(options, correct, order) {
  const L = ['A', 'B', 'C', 'D'];
  const newOpts = {}; let newCorrect = null;
  order.forEach((oldL, i) => {
    newOpts[L[i]] = options[oldL];
    if (oldL === correct) newCorrect = L[i];
  });
  return { options: newOpts, correct: newCorrect };
}

// ------------------- clean-JSON English source (optional) -----------------
//
// Some users already have a clean, correctly-transcribed JSON of the English
// questions (e.g. exported from another tool) and only need the PDF for its
// colour-coded answer key. `alignEnglishJson` merges the two: JSON supplies
// the question/option TEXT (trusted, no OCR noise); the OCR'd PDF supplies
// which option is correct (via colour) by being aligned to the JSON question
// it corresponds to.
//
// Alignment is same-language (English-English), so plain word-overlap
// similarity is reliable — no need for the cross-language numeric-token
// tricks used in matchQuestions(). A Needleman-Wunsch style global alignment
// (not greedy bipartite) is used because the two lists are expected to be in
// the same order but may differ in length (the OCR pass can spuriously split
// or merge a question), so gaps must be allowed on either side.

function englishWords(s) {
  return (s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').split(' ').filter((w) => w.length > 1);
}

const normText = (s) => (s || '').toLowerCase().replace(/\s+/g, ' ').trim();

// Two recurring RRB question shapes read far better with line structure than as
// one flat paragraph. Incoming text is flattened first (source line breaks are
// unreliable), then — for JUST these two shapes, keyed on unambiguous markers —
// the layout is rebuilt to match the target schema. Anything else is returned
// flat, unchanged. Handles English and Hindi.
//   1. a number/symbol SERIES wrapped in "(Left) … (Right)" / "(बाएं) … (दाएं)"
//   2. a "Statements: … Conclusions: …" logical-reasoning block ("कथन/निष्कर्ष")
// Line breaks use the " \n" / " \n\n" convention of the target files (a space
// precedes every newline).
export function structureQuestionText(text) {
  const flat = (text || '').replace(/\s+/g, ' ').trim();
  return structureSeries(flat) || structureStatements(flat) || flat;
}

function structureSeries(s) {
  const m = s.match(/\((?:Left|बाएं|बाएँ)\)[\s\S]*?\((?:Right|दाएं|दाएँ)\)/);
  if (!m) return null;
  const before = s.slice(0, m.index).trim();
  const after = s.slice(m.index + m[0].length).trim();
  return [before, m[0].trim(), after].filter(Boolean).join(' \n\n');
}

function structureStatements(s) {
  const schemes = [
    { s: /\bStatements?\s*:/i, c: /\bConclusions?\s*:/i },
    { s: /कथन\s*[:ः]/, c: /निष्कर्ष\s*[:ः]/ },
  ];
  for (const sc of schemes) {
    const sm = s.match(sc.s), cm = s.match(sc.c);
    if (!sm || !cm || cm.index <= sm.index) continue;
    const intro = s.slice(0, sm.index).trim();
    const stmts = splitItems(s.slice(sm.index + sm[0].length, cm.index).trim());
    const concls = splitItems(s.slice(cm.index + cm[0].length).trim());
    if (!stmts.length || !concls.length) continue;
    const parts = [];
    if (intro) parts.push(intro);
    parts.push('**' + sm[0].trim() + '** \n' + stmts.join(' \n'));
    parts.push('**' + cm[0].trim() + '** \n' + concls.join(' \n'));
    return parts.join(' \n\n');
  }
  return null;
}

// Split a run of statements/conclusions into individual lines. Prefer explicit
// enumeration labels — "(I):", "(1)", "(a)", "Statement A:", "कथन A:" — else fall
// back to sentence boundaries (English "." / Hindi "।").
function splitItems(text) {
  const t = (text || '').trim();
  if (!t) return [];
  const byLabel = t.split(/\s+(?=(?:\((?:[ivxlcdmIVXLCDM]+|\d+|[a-zA-Z])\)|(?:Statement|कथन|निष्कर्ष)\s*[A-Za-z0-9]?)\s*[:.])/);
  if (byLabel.length > 1) return byLabel.map((x) => x.trim()).filter(Boolean);
  return t.split(/(?<=[.।])\s+/).map((x) => x.trim()).filter(Boolean);
}

function textSim(a, b) {
  const ta = englishWords(a), tb = englishWords(b);
  if (!ta.length && !tb.length) return 1;
  if (!ta.length || !tb.length) return 0;
  return jaccard(ta, tb);
}

function questionSim(j, e) {
  const qSim = textSim(j.question, e.question);
  const oSim = textSim((j.options || []).join(' '), Object.values(e.options || {}).join(' '));
  return 0.5 * qSim + 0.5 * oSim;
}

function humanizeSubject(id) {
  if (!id) return null;
  const spaced = String(id).replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
  const title = spaced.replace(/\b\w/g, (c) => c.toUpperCase());
  for (const kw of SECTION_KEYWORDS) if (kw.toLowerCase() === title.toLowerCase()) return kw;
  return title || null;
}

const ALIGN_GAP = 0.3;      // cost of leaving a json/extracted question unmatched
const MIN_ALIGN_SCORE = 0.15; // below this, a forced alignment is discarded

// Needleman-Wunsch global alignment of jsonQs against extractedQs using
// questionSim as the match score. Returns an array (len = jsonQs.length) of
// matched extracted-index-or-null, one per json question, in json order.
function alignByContent(jsonQs, extractedQs) {
  const n = jsonQs.length, m = extractedQs.length;
  if (n === 0) return [];
  if (m === 0) return new Array(n).fill(null);
  const dp = Array.from({ length: n + 1 }, () => new Float64Array(m + 1));
  const ptr = Array.from({ length: n + 1 }, () => new Uint8Array(m + 1)); // 1=diag,2=up,3=left
  for (let i = 1; i <= n; i++) { dp[i][0] = -i * ALIGN_GAP; ptr[i][0] = 2; }
  for (let j = 1; j <= m; j++) { dp[0][j] = -j * ALIGN_GAP; ptr[0][j] = 3; }
  // pre-compute similarity matrix (n*m is small: a few hundred x a few hundred at most)
  const sim = Array.from({ length: n }, () => new Float64Array(m));
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) sim[i][j] = questionSim(jsonQs[i], extractedQs[j]);
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      const diag = dp[i - 1][j - 1] + sim[i - 1][j - 1];
      const up = dp[i - 1][j] - ALIGN_GAP;
      const left = dp[i][j - 1] - ALIGN_GAP;
      if (diag >= up && diag >= left) { dp[i][j] = diag; ptr[i][j] = 1; }
      else if (up >= left) { dp[i][j] = up; ptr[i][j] = 2; }
      else { dp[i][j] = left; ptr[i][j] = 3; }
    }
  }
  const match = new Array(n).fill(null);
  let i = n, j = m;
  while (i > 0 || j > 0) {
    const p = i > 0 && j > 0 ? ptr[i][j] : (i > 0 ? 2 : 3);
    if (p === 1) { if (sim[i - 1][j - 1] >= MIN_ALIGN_SCORE) match[i - 1] = j - 1; i--; j--; }
    else if (p === 2) { i--; }
    else { j--; }
  }
  return match;
}

// jsonQuestions: array of { question, options:[4 strings], q_number?, subject_id?, ... }
//                (raw objects from the user's uploaded JSON; extra fields ignored/kept)
// extractedQuestions: the normal OCR-derived questions array (from extractQuestions()),
//                      used only to source the colour-detected correct answer + PDF region.
// Returns { questions: [...] } — same shape extractQuestions() produces, so it's a
// drop-in replacement for the English side of the pipeline.
// opts.byIndex: pair json[i] with extracted[i] positionally instead of by
// content. Use this for a Hindi JSON that's already in Hindi-PDF order — Hindi
// (Devanagari) text has too few latin tokens for content alignment to be
// reliable, but the position mapping is exact. When byIndex, json order is
// preserved as given (assumed already in PDF sequence).
export function alignEnglishJson(jsonQuestions, extractedQuestions, opts = {}) {
  const extracted = extractedQuestions || [];
  const ordered = opts.byIndex
    ? jsonQuestions.slice()
    : [...jsonQuestions].sort((a, b) => (a.q_order ?? a.q_number ?? 0) - (b.q_order ?? b.q_number ?? 0));
  const matchIdx = opts.byIndex
    ? ordered.map((_, i) => (i < extracted.length ? i : null))
    : alignByContent(ordered, extracted);
  const letters = ['A', 'B', 'C', 'D'];
  const questions = ordered.map((j, idx) => {
    const e = matchIdx[idx] != null ? extracted[matchIdx[idx]] : null;
    const opts4 = (j.options || []).slice(0, 4);
    const options = {};
    letters.forEach((L, k) => { options[L] = (opts4[k] || '').replace(/\s+/g, ' ').trim(); });
    // Line up each JSON option with the scanned option it corresponds to, to
    // carry over the colour-detected correct answer and the per-option ID.
    //   byIndex: JSON is a faithful in-order copy of the scan -> map slot→slot.
    //   content: map as a bijection — exact text match first (robust for short
    //            options like "2"/"F" that textSim can't tell apart), then text
    //            similarity, then positional for whatever's left.
    const optionIds = {}; let correct = null, lowConfidence = false;
    if (e) {
      const map = {};                                    // json letter -> extraction letter
      if (opts.byIndex) {
        for (const L of letters) map[L] = L;
      } else {
        const remaining = new Set(letters);
        for (const L of letters) {                       // pass 1: exact text
          const EL = letters.find((k) => remaining.has(k) && normText(e.options[k]) === normText(options[L]) && normText(options[L]));
          if (EL) { map[L] = EL; remaining.delete(EL); }
        }
        for (const L of letters) {                       // pass 2: best similarity
          if (map[L]) continue;
          let bestEL = null, best = 0;
          for (const EL of remaining) { const s = textSim(options[L], e.options[EL] || ''); if (s > best) { best = s; bestEL = EL; } }
          if (bestEL) { map[L] = bestEL; remaining.delete(bestEL); }
        }
        const leftJ = letters.filter((L) => !map[L]);    // pass 3: positional leftovers
        const leftE = [...remaining];
        leftJ.forEach((L, k) => { if (leftE[k]) map[L] = leftE[k]; });
      }
      for (const L of letters) {
        const EL = map[L]; if (!EL) continue;
        optionIds[L] = (e.optionIds && e.optionIds[EL]) || '';
        if (e.correct && EL === e.correct) { correct = L; lowConfidence = normText(options[L]) !== normText(e.options[EL]) && textSim(options[L], e.options[EL] || '') < 0.35; }
      }
    }
    const qtext = structureQuestionText(j.question);
    const needsReview = !qtext || Object.values(options).some((v) => !v) ||
                        !e || !correct || lowConfidence;
    return {
      srcNo: j.q_number ?? (e && e.srcNo) ?? (idx + 1),
      qid: e ? (e.qid || '') : '',
      section: humanizeSubject(j.subject_id) || (e && e.section) || null,
      question: qtext,
      options,
      optionIds,
      chosen: e ? (e.chosen || null) : null,
      correct,
      needsReview,
      notes: !e ? ['no matching question found in PDF scan'] : (!correct ? ['could not detect correct answer from scan'] : []),
      page: e ? e.page : null,
      region: e ? e.region : null,
      raw: j,
    };
  });
  return { questions };
}

// ------------------------- exam metadata (best-effort) --------------------
//
// Everything here is either read directly off the PDF's own cover-page text
// (Test Date / Test Time / Subject / CEN number / marking-scheme note / the
// "RAILWAY RECRUITMENT BOARD" letterhead) or off the uploaded file's name.
// Nothing is invented: a field that can't be found is left "" (or null for
// numbers) rather than guessed, so the caller can always fill in the schema's
// keys and know at a glance which ones still need a human.

const KNOWN_SUBJECTS = {
  general_science: { en: 'General Science', hi: 'सामान्य विज्ञान' },
  mathematics: { en: 'Mathematics', hi: 'गणित' },
  general_intelligence_reasoning: { en: 'General Intelligence and Reasoning', hi: 'सामान्य बुद्धिमत्ता एवं तर्कशक्ति' },
  general_awareness_current_affairs: { en: 'General Awareness and Current Affairs', hi: 'सामान्य ज्ञान एवं वर्तमान घटनाएँ' },
};
// canonical SECTION_KEYWORDS label -> this schema's subject_code convention
// (the target schema drops "and"/"current" from the code, unlike our own
// section-label strings, which stay human-readable for the UI)
const SECTION_TO_CODE = {
  'General Science': 'general_science',
  'Mathematics': 'mathematics',
  'General Intelligence and Reasoning': 'general_intelligence_reasoning',
  'General Awareness and Current Affairs': 'general_awareness_current_affairs',
};

// Turn a detected section label (or any free-text subject) into a subject_id
// slug. Known RRB sections map to the exact codes used by the target schema;
// anything else is genericized (lowercase, non-alnum -> _) rather than blank,
// since it IS derived from the PDF, just not one of the four known subjects.
export function sectionToSubjectCode(section) {
  if (!section) return '';
  if (SECTION_TO_CODE[section]) return SECTION_TO_CODE[section];
  return section.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
}
export function subjectDisplayName(code) {
  if (!code) return null;
  if (KNOWN_SUBJECTS[code]) return KNOWN_SUBJECTS[code];
  // an uploaded JSON's own subject_id convention may include "_and_" where the
  // target schema's subject_code drops it (e.g. general_intelligence_and_reasoning
  // vs general_intelligence_reasoning) — normalize before giving up.
  const normalized = code.replace(/_and_/g, '_');
  return KNOWN_SUBJECTS[normalized] || null;
}

function two(n) { return String(n).padStart(2, '0'); }

// Acronyms that should stay uppercase when title-casing an exam-name slug.
const EXAM_ACRONYMS = new Set(['rrb', 'ssc', 'ntpc', 'alp', 'je', 'rrc', 'cbt', 'rpf', 'ibps', 'sbi']);
function titleCaseExam(slug) {
  return String(slug || '').split(/[_\s]+/).filter(Boolean).map((w) => {
    if (EXAM_ACRONYMS.has(w.toLowerCase())) return w.toUpperCase();
    if (w.length <= 2) return w.toUpperCase();          // single letters like "d" -> "D"
    return w[0].toUpperCase() + w.slice(1);
  }).join(' ');
}

// Parse a per-question `id` such as
//   "rrb_group_d_cbt_2025_12_02_shift_2_cen_08_2024_en_q1"
// into exam-level metadata. This id (from the uploaded English JSON) is the most
// reliable source — it encodes exam name, paper, date, shift and CEN number.
// Every field is optional; unknown parts come back "" / null.
export function parseExamId(id) {
  const out = { exam_id: '', exam_name: '', paper_name: null, cen_number: '',
                date: '', year: '', shift: '', language: '' };
  if (!id) return out;
  const s = String(id).trim();
  // exam_id = the id without the trailing "_<lang>_q<N>" (or bare "_q<N>")
  out.exam_id = s.replace(/_(en|hi)(_q\d+)?$/i, '').replace(/_q\d+$/i, '');
  const langM = s.match(/_(en|hi)(?:_q\d+)?$/i);
  if (langM) out.language = langM[1].toLowerCase();
  const dateM = s.match(/_(\d{4})_(\d{2})_(\d{2})(?:_|$)/);
  if (dateM) { out.date = `${dateM[1]}-${dateM[2]}-${dateM[3]}`; out.year = dateM[1]; }
  const shiftM = s.match(/_shift_(\d+)/i);
  if (shiftM) out.shift = `Shift ${shiftM[1]}`;
  const cenM = s.match(/_cen_(\d+)_(\d{4})/i);
  if (cenM) out.cen_number = `CEN ${cenM[1]}/${cenM[2]}`;
  const cbtM = s.match(/_(cbt)(\d*)_/i);
  if (cbtM) out.paper_name = { label: cbtM[2] ? `CBT ${cbtM[2]}` : 'CBT', value: 'cbt' };
  // exam_name = the tokens before the paper token (or before the date if none)
  let cut = s.search(/_cbt(\d*)_/i);
  if (cut < 0) cut = s.search(/_\d{4}_\d{2}_\d{2}(?:_|$)/);
  if (cut > 0) out.exam_name = titleCaseExam(s.slice(0, cut));
  return out;
}

// Parse whatever can be read off the uploaded PDF's filename: paper number,
// date, shift. Generic (regex-driven), not hardcoded to one exam series.
export function parseExamFilename(name) {
  const out = { paper_name: null, date: null, year: null, shift: null };
  if (!name) return out;
  // normalize separators to spaces FIRST so every match/removal below works
  // uniformly and word-boundaries (\b) behave (an underscore is a \w char,
  // so "Paper_2" would otherwise hide the boundary after "Paper").
  const base = name.replace(/\.pdf$/i, '').replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim();

  const cbt = base.match(/CBT\s?(\d+)?/i);
  if (cbt) out.paper_name = { label: cbt[1] ? `CBT ${cbt[1]}` : 'CBT', value: 'cbt' };

  const date = base.match(/(\d{1,2})\s(\d{1,2})\s(\d{4})/);
  if (date) {
    // ambiguous DD-MM vs MM-DD; these papers are always DD-MM-YYYY
    out.date = `${date[3]}-${two(date[2])}-${two(date[1])}`;
    out.year = date[3];
  }

  const shift = base.match(/S(?:hift)?\s?(\d+)/i);
  if (shift) out.shift = `Shift ${shift[1]}`;

  // exam name = whatever's left after stripping the bits we just matched,
  // plus generic filler words, separators collapsed to single spaces.
  const rest = base
    .replace(cbt ? cbt[0] : '', ' ')
    .replace(date ? date[0] : '', ' ')
    .replace(shift ? shift[0] : '', ' ')
    .replace(/\bpaper\b/gi, ' ')
    .replace(/\bhindi\b/gi, ' ')
    .replace(/\benglish\b/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  out.exam_name = rest || null;
  return out;
}

function parseFraction(s) {
  if (!s) return null;
  const m = s.match(/(\d+)\s*\/\s*(\d+)/);
  if (m) return Math.round((Number(m[1]) / Number(m[2])) * 100) / 100;
  const n = parseFloat(s);
  return Number.isFinite(n) ? n : null;
}

function to24h(hh, mm, ap) {
  let h = Number(hh) % 12;
  if (/pm/i.test(ap)) h += 12;
  return h * 60 + Number(mm || 0);
}

// Parse the cover-page text (question-header block: Test Date / Test Time /
// Subject / CEN number / the negative-marking note / the letterhead) that the
// question parser deliberately discards. `text` should be the page-1 OCR
// lines joined with spaces, in top-to-bottom order.
export function parseExamHeader(text) {
  const out = {
    cen_number: '', date: '', year: '', test_time: '', shift: '',
    stage: '', level: '', duration_minutes: null,
    conducting_body: '', conducting_body_short: '',
    marking_scheme: { correct: null, incorrect: null, unattempted: null },
  };
  if (!text) return out;

  const cen = text.match(/CEN\D{0,3}(\d+)\s*\/\s*(\d{4})/i);
  if (cen) out.cen_number = `CEN ${cen[1]}/${cen[2]}`;

  const date = text.match(/Test\s*Date\D{0,3}(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/i);
  if (date) { out.date = `${date[3]}-${two(date[2])}-${two(date[1])}`; out.year = date[3]; }

  const time = text.match(/Test\s*Time\D{0,3}(\d{1,2})[:.](\d{2})\s*([AP]M)\s*[-–]\s*(\d{1,2})[:.](\d{2})\s*([AP]M)/i);
  if (time) {
    out.test_time = `${time[1]}:${time[2]} ${time[3].toUpperCase()} - ${time[4]}:${time[5]} ${time[6].toUpperCase()}`;
    const startMin = to24h(time[1], time[2], time[3]);
    let endMin = to24h(time[4], time[5], time[6]);
    if (endMin < startMin) endMin += 24 * 60; // crosses midnight (unlikely, but safe)
    out.duration_minutes = endMin - startMin;
  }

  const level = text.match(/Level\s*0?(\d+)/i);
  if (level) out.level = `Level ${two(level[1])}`;
  // OCR frequently misreads the roman numeral "I" as a pipe "|" here
  const stage = text.match(/Stage\s*([IVXLC|]+)/i);
  if (stage) out.stage = `Stage ${stage[1].toUpperCase().replace(/\|/g, 'I')}`;

  if (/RAILWAY RECRUITMENT BOARD/i.test(text)) {
    out.conducting_body = 'Railway Recruitment Board';
    out.conducting_body_short = 'RRB';
  }

  const correct = text.match(/Correct Answer will carry\s*([\d/.]+)\s*mark/i);
  const incorrect = text.match(/Incorrect Answer will carry\s*([\d/.]+)\s*Negative mark/i);
  if (correct || incorrect) {
    out.marking_scheme = {
      correct: correct ? parseFraction(correct[1]) : null,
      incorrect: incorrect ? -parseFraction(incorrect[1]) : null,
      unattempted: 0,
    };
  }
  return out;
}

// ----------------------------- matching -----------------------------------

const STOP = new Set(('the a an of to in on for is are be by with and or which '
  + 'following statements statement correct select from given').split(' '));

function latinTokens(s) {
  const out = [];
  const re = /[A-Za-z0-9][A-Za-z0-9.%+\-\/]*/g;
  let m;
  while ((m = re.exec(s || '')) !== null) {
    let tok = m[0].toLowerCase().replace(/[.]+$/, '');
    if (tok.length < 2) continue;
    if (STOP.has(tok)) continue;
    out.push(tok);
  }
  return out;
}

// digit-bearing tokens (numbers, %, formulae) are strong cross-language keys
function numericTokens(s) {
  return latinTokens(s).filter(t => /\d/.test(t));
}

function jaccard(aArr, bArr) {
  const a = new Set(aArr), b = new Set(bArr);
  if (a.size === 0 && b.size === 0) return 0;
  let inter = 0;
  for (const x of a) if (b.has(x)) inter++;
  return inter / (a.size + b.size - inter);
}

function overlapCount(aArr, bArr) {
  const b = new Set(bArr);
  let n = 0;
  for (const x of new Set(aArr)) if (b.has(x)) n++;
  return n;
}

// Feature = a Map of token -> weight class. class 2 = appears in the correct
// option (stronger), class 1 = appears elsewhere. Tokens are latin words and
// numeric/formula tokens — the only things that survive across languages.
function qFeatures(q) {
  const correctText = q.correct ? q.options[q.correct] : '';
  const all = q.question + ' ' + Object.values(q.options).join(' ');
  const set = new Map();
  const add = (arr, cls) => {
    for (const t of arr) set.set(t, Math.max(set.get(t) || 0, cls));
  };
  add(latinTokens(all), 1);
  add(numericTokens(all), 1);
  add(latinTokens(correctText), 2);
  add(numericTokens(correctText), 2);
  // optional machine-translated English (booster): question tokens weak,
  // correct-option tokens strong. Lets pure-Devanagari questions match.
  if (q._mtQ) add(latinTokens(q._mtQ), 1);
  if (q._mtCorrect) add(latinTokens(q._mtCorrect), 2);
  return set; // Map<token, class>
}

// Score how likely an English question `e` and Hindi question `h` are the same,
// using IDF weights so rare shared tokens (e.g. "14.28", "solenoid") count far
// more than common ones (e.g. "2", "which"), and a boost when a shared token
// sits in both correct options.
export function matchScore(ef, hf, idf) {
  let s = 0;
  const [small, big] = ef.size <= hf.size ? [ef, hf] : [hf, ef];
  for (const [t, c1] of small) {
    if (!big.has(t)) continue;
    const c2 = big.get(t);
    const w = idf.get(t) || 1;
    const bothCorrect = c1 === 2 && c2 === 2 ? 2.5 : 1;
    s += w * bothCorrect;
  }
  return s;
}

/*
 * Greedy bipartite matching between English and Hindi question lists.
 * Returns pairs [{ en:index|null, hi:index|null, score, alternates:[...] }]
 */
export function matchQuestions(enList, hiList) {
  const ef = enList.map(qFeatures);
  const hf = hiList.map(qFeatures);
  // document frequency across the combined corpus -> idf
  const df = new Map();
  for (const f of [...ef, ...hf]) for (const t of f.keys()) df.set(t, (df.get(t) || 0) + 1);
  const N = ef.length + hf.length;
  const idf = new Map();
  for (const [t, d] of df) idf.set(t, Math.log((N + 1) / (d + 0.5)));

  const cand = [];
  for (let i = 0; i < enList.length; i++) {
    for (let j = 0; j < hiList.length; j++) {
      const sc = matchScore(ef[i], hf[j], idf);
      if (sc > 0) cand.push({ i, j, sc });
    }
  }
  cand.sort((a, b) => b.sc - a.sc);
  const enUsed = new Array(enList.length).fill(false);
  const hiUsed = new Array(hiList.length).fill(false);
  const enToHi = new Array(enList.length).fill(null);
  const enScore = new Array(enList.length).fill(0);
  // best alternates per english question for the review UI
  const enAlts = enList.map(() => []);
  for (const c of cand) {
    if (enAlts[c.i].length < 3) enAlts[c.i].push({ hi: c.j, score: +c.sc.toFixed(2) });
    if (enUsed[c.i] || hiUsed[c.j]) continue;
    enUsed[c.i] = true; hiUsed[c.j] = true;
    enToHi[c.i] = c.j; enScore[c.i] = c.sc;
  }
  const CONF = 6; // score >= CONF => high-confidence auto-match
  const pairs = [];
  for (let i = 0; i < enList.length; i++) {
    pairs.push({
      en: i,
      hi: enToHi[i],
      score: +enScore[i].toFixed(2),
      lowConfidence: enScore[i] < CONF,
      alternates: enAlts[i],
    });
  }
  // unmatched hindi questions
  for (let j = 0; j < hiList.length; j++) {
    if (!hiUsed[j]) pairs.push({ en: null, hi: j, score: 0, lowConfidence: true, alternates: [] });
  }
  return pairs;
}
