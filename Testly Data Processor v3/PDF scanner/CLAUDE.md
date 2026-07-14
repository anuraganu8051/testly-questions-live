# RRB Exam PDF → Bilingual JSON

Turn RRB (Railway Recruitment Board) answer-key PDFs — the same exam in **English
and Hindi** — into one clean **bilingual JSON** with the correct answer, matched
question-by-question and option-by-option across the two languages.

The heavy lifting is done by the offline browser tool in [`exam-json-tool/`](exam-json-tool/).
This file is the project playbook: the workflow, the extraction prompts, and the
input/output schemas.

---

## Repo layout

- `RRB Group D Official Paper (…03 Dec, 2025 Shift 1) en.pdf` / `… hi.pdf` — the
  **new** testbook-style papers. These carry an **embedded text layer** plus a
  per-question **Question ID** and per-option **Option ID** (see accuracy notes).
- `RRB-Group-D-CBT-1-Paper_*` — **older** papers (text layer, but **no** IDs).
- `exam-json-tool/` — the browser app that does extraction + matching + export.
- `hindi example.json`, `english question.json` — sample **input** JSONs (the
  minimal shapes you paste into the tool).
- `FINAL READY FILE/…/*.json` — finished, hand-curated **output** (the golden
  bilingual schema — see "Output schema").
- `finalJsonFormate.json` — reference dump of the target output schema.

---

## The accurate workflow (new PDFs with Question IDs)

1. **Open the tool** — `cd exam-json-tool && npm start`, then open
   http://localhost:5173 (first time: `npm install && npm run setup`).
2. **Drop the English PDF and the Hindi PDF.**
3. **(Optional but recommended) paste clean text JSON** into the two boxes:
   - **English questions JSON** — aligned to the English PDF by *content*.
   - **Hindi questions JSON** — aligned to the Hindi PDF by *position*, so it
     **must be in the exact Hindi-PDF order**.
   Use the prompts below to produce these from the PDFs. If you skip them, the
   tool uses the PDF's own embedded text (also accurate for these papers).
4. **Extract & Match.** For the new format this takes seconds (no OCR):
   - Questions are matched EN↔HI by their shared **Question ID** → 100% exact.
   - Hindi options are auto-reordered to the English A–D order via the shared
     **Option IDs** (no manual dragging).
   - The correct answer is read from the **green** option colour on the render.
5. **Review.** Fix anything flagged (mainly figure/diagram questions where the
   colour can't be sampled). "Show source PDF" shows a crop tight to the
   question + its 4 options (the ID/Status table is excluded). Each row has a
   **subject dropdown** that sets the question's `subject_id`; its options are
   the exam-info subject codes (rename a code there and it remaps every question
   that used it).
6. **Exam info (step 3, before Export)**: an editable form, pre-filled with the
   auto-derived `exam_info` (see below). Fix anything that needs it — the export
   updates live. **↻ Recalculate from questions** refreshes total/subjects/
   difficulty after you delete questions.
7. **Export → "Download JSON (exam format)"** → the bilingual schema below.
   Saves into `FINAL READY FILE / <exam_name> / <english-pdf-name>.json` (folder
   from `exam_info.exam_name`; filename = the English PDF's name minus its
   language suffix). You pick the folder holding `FINAL READY FILE` once (File
   System Access API, Chrome/Edge); existing folders are reused, and the
   **📁 Change…** button re-picks it. Other browsers fall back to a plain download.
8. **Auto-save / resume**: the session (edits, matches, and the exam-info form)
   is saved in the browser (IndexedDB) on every change, so reopening the app
   restores it automatically — no re-running. After downloading, click
   **✓ Finish & clear** to wipe it and start fresh.

For **old PDFs** (no IDs) the tool falls back to OCR (if needed) + lexical
TF-IDF matching (~70–80% auto); pair the rest in the review screen.

---

## Extraction prompt — Hindi PDF → JSON

Paste this to an LLM together with the **Hindi** PDF. Output goes in the tool's
**Hindi questions JSON** box. Order is load-bearing (the tool aligns by position).

```
You are extracting questions from a Hindi RRB exam answer-key PDF into JSON.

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
  - Only if a construct cannot be written faithfully in Unicode (stacked
    fractions, matrices, nested radicals, integrals), fall back to inline LaTeX
    for just that part, wrapped in $…$, e.g.
    "$\frac{5^{3x+4}+125^{x+1}}{125^{x+1}-5^{3x+2}}$".
  - Never render a formula as an image reference or as garbled text.
  - (You don't add any latex flag — the tool auto-detects a $…$ span and tags
    that content block "latex": "true" in the exported schema.)

Layout & formatting:
  - Output each question as ONE flat line — do NOT add "\n" line breaks. The tool
    rebuilds the layout for the two special shapes below from the markers you keep.
  - Statements/conclusions questions: keep the literal labels "Statements:" and
    "Conclusions:" (Hindi "कथनः" / "निष्कर्षः"), and label each conclusion
    "(I):", "(II):", … The tool splits these onto their own lines and bolds the
    labels automatically.
  - Number/symbol series questions: keep the whole series inline and verbatim,
    including the "(Left) … (Right)" (Hindi "(बाएं) … (दाएं)") wrapper and every
    symbol (& £ $ * # € % © …), e.g.
    "(Left) 6 7 8 9 & 5 £ & $ £ $ 1 * * # * € 8 % 8 © 7 (Right)".

Hard rules:
  - Output ONLY a JSON array. No prose, no markdown, no ``` fences.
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
```

## Extraction prompt — English PDF → JSON

Same as above, but say **English** instead of Hindi/Devanagari (drop the "do not
translate" line), and keep the **Maths & formulae** block unchanged. English is
aligned by content, so order matters less, but keeping PDF order is still safest.
You may optionally add `"q_number"`, `"q_order"`, `"id"`, `"question_type"` per
object — the tool passes any extra fields through untouched.

---

## Input JSON shapes (what you paste)

Minimal Hindi (see `hindi example.json`) — the only required fields:

```json
[
  { "question": "…", "options": ["…", "…", "…", "…"] }
]
```

English may be richer (see `english question.json`); extra keys pass through:

```json
[
  { "q_number": 1, "q_order": 1, "id": "…", "question_type": "mcq",
    "question": "…", "options": ["…", "…", "…", "…"] }
]
```

The tool computes/overrides only `question`, `options`, `correct_answer`, and
`subject_id`; everything else you supplied is preserved verbatim.

---

## Output schema (the golden bilingual format)

`[{ "exam_info": {…}, "sections": [ …one object per question… ] }]`. A section:

```json
{
  "q_number": 1, "q_order": 1,
  "id": "rrb_group_d_cbt_2025_12_03_shift_1_cen_08_2024_en_q1",
  "question_type": "mcq",
  "subject_id": "general_science",
  "question": [{ "type": "text", "value": { "en": "…", "hi": "…" } }],
  "options": [
    { "key": "A", "content": [{ "type": "text", "value": { "en": "…", "hi": "…" } }] }
  ],
  "correct_answer": "C",
  "difficulty": "", "tags": [], "solution": ""
}
```

`correct_answer` is the option **letter** (`"A"`–`"D"`). `subject_id` is derived
from the PDF's `Section :` headers (`general_science`, `mathematics`,
`general_intelligence_reasoning`, `general_awareness_current_affairs`).

**LaTeX flag.** Any content block (question or option) whose text contains a
`$…$` LaTeX span is tagged `"latex": "true"`, placed between `type` and `value`,
so a downstream renderer knows to render it. Blocks with only plain text or
Unicode maths (and false-positives like a `$5` price) are **not** tagged. Detection
is a `$…$` span containing a LaTeX control char (`\ ^ _ { }`):

```json
{ "type": "text", "latex": "true",
  "value": { "en": "Simplify $\\frac{5^{3x+4}+125^{x+1}}{125^{x+1}-5^{3x+2}}$.",
             "hi": "$\\frac{5^{3x+4}+125^{x+1}}{125^{x+1}-5^{3x+2}}$ को सरल कीजिए।" } }
```

**Auto-formatted question shapes.** Question text is flattened to one line, then
two recurring shapes are rebuilt with line structure (`core.js`
`structureQuestionText`, applied to English and Hindi):
- **Number/symbol series** — the `(Left) … (Right)` / `(बाएं) … (दाएं)` run is put
  on its own line with a blank line above and below.
- **Statements/Conclusions** — `**Statements:**` / `**Conclusions:**` (Hindi
  `**कथनः**` / `**निष्कर्षः**`) become bold headers, each statement/conclusion on
  its own line. Uses the `" \n"` / `" \n\n"` convention (a space before each
  newline). Any other question stays flat.

### exam_info derivation (editable in step 3)

Most of `exam_info` is auto-derived, then editable in the **Exam info** form
before Export:
- The primary source is the per-question **`id`** from the English JSON, e.g.
  `rrb_group_d_cbt_2025_12_02_shift_2_cen_08_2024_en_q1` yields:
  - `exam_id` = the id minus the `_en_q1` suffix,
  - `exam_name` "RRB Group D", `paper_name` `{CBT, cbt}`, `cen_number` "CEN 08/2024",
  - `date` "2025-12-02", `year` "2025", `shift` "Shift 2",
  - `exam_display_name` "RRB Group D 2024 | 2 Dec 2025 | Shift 2".
- The PDF cover page fills gaps (`stage`, `level`, `marking_scheme`, `duration_minutes`).
- `test_time` is **left blank** on purpose (AM/PM is unreliable) — fill it in the form.
- `difficulty_distribution` is computed from each question's `difficulty` key; if
  **no** question has one, all three counts are `null`.
- `total_questions` / `subjects` are computed from the questions; **↻ Recalculate**
  refreshes them after deletes.
- Still worth a human check: `paper_language`, `conducting_body` spelling
  ("Boards" vs "Board"), and `correct_answer` for figure/diagram questions the
  colour scan flags.

---

## Accuracy notes & limits

- **Matching**: exact via Question ID on the new PDFs; lexical (~70–80%) on old
  ones without IDs.
- **Correct answer**: always from the **green** option colour (the text layer
  has no colour). Near-100% except figure-only questions with no coloured text —
  those are flagged `needsReview`; set the answer manually.
- **Options across languages**: pinned by shared Option IDs, so identical
  options sit under the same A–D letter automatically.
- **Maths**: prefer Unicode; fall back to inline `$…$` LaTeX. The review screen
  shows raw `$…$` (no rendering) — fine for verifying, needs a LaTeX-aware
  renderer downstream.
- **UTF-8 everywhere.** On Windows, when inspecting JSON via Python use
  `PYTHONIOENCODING=utf-8` to avoid cp1252 encode errors.

## Tool internals (for changes to `exam-json-tool/`)

- `public/js/core.js` — pure extraction/matching logic (Node-testable):
  `extractQuestionsFromText` (text layer), `extractQuestions` (OCR/colour),
  `matchByQuestionId`, `alignOptionsByOptionId`, `alignEnglishJson`,
  `matchQuestions` (lexical), `structureQuestionText`, `parseExamId`, and
  exam-header parsing.
- `public/js/app.js` — UI, mupdf render, text-layer read vs Tesseract OCR,
  review screen, the editable **exam-info form** (`deriveExamInfo` /
  `computeQuestionDerived` / `renderExamInfo`), export, and IndexedDB
  auto-save/restore (`model` record = edits/matches/exam-info on every change;
  `images` record = page JPEGs per run; "Finish & clear" deletes both).
- `server.mjs` — static server (needed so WASM/workers load). `npm start`.
- mupdf 1.28 (WASM) is vendored under `public/vendor/`; `npm run setup` fetches
  it plus OCR data. After setup the app is fully offline.
