# Bilingual Exam PDF → JSON

Turn scanned/image **MCQ exam PDFs** (like the RRB answer-key papers) into clean
**JSON** — including the **correct answer** — completely **offline** and **free**.

Built for the common case where you have the **same exam in two languages**
(English + Hindi) with the **questions and options shuffled** between the two
papers, and you want them **matched together** in one JSON.

It runs entirely in your browser. No API keys, no uploads, no cost — the PDFs
never leave your machine.

---

## What it does

1. **Reads the embedded text layer** when the PDF has one (the newer
   testbook-style answer keys do). This gives the exact question/option text —
   **no OCR guessing** — plus, for the newest format, a per-question **Question
   ID** and per-option **Option ID**. It **renders** each page with **mupdf**
   (WASM) too, but only to read the answer-key **colour** (the text layer has
   none). For older **scanned-image** PDFs with no text layer, it falls back to
   **OCR** (Tesseract.js: `eng` / `hin+eng`) — mupdf's sharp rendering keeps
   Devanagari conjuncts crisp so OCR doesn't invent Latin garbage.
2. **Uses your JSON text if you paste it.** Two optional paste boxes — **English
   questions JSON** and **Hindi questions JSON** — let you supply clean,
   as-typed `question`/`options` text that replaces the extracted text entirely.
   The English JSON is aligned to the scan by **content** (immune to a different
   option order); the Hindi JSON is aligned by **position** (it's expected in
   Hindi-PDF order). The PDF is still read for the correct-answer colour and the
   Question IDs. An extra **"English (your JSON schema)"** export button appears,
   giving back your original objects untouched plus a `correct_answer` field.
3. **Reads the answer key from colour** — the correct option is printed green
   (with a tick), wrong options red. The tool samples pixels to detect this, so
   it works even though the text layer / OCR can't "see" colour. *(This is the
   reliable part — near 100% on these papers.)*
4. **Parses** each page structurally: question text, then the four options
   (`A`–`D`), then (new format) the `Question ID` / `Option N ID` metadata
   table. Language-independent — Hindi options carry the same `A.`–`D.` markers.
5. **Matches** English ↔ Hindi questions by their shared **Question ID** when
   both PDFs carry it — **exact, 100%**. The shared **Option IDs** then
   auto-reorder the Hindi options to sit under the same `A`–`D` letters as
   English (no manual dragging). When there are no IDs (old scanned PDFs), it
   falls back to lexical TF-IDF matching (~70–80%; pair the rest in review).
6. **Review screen**: side-by-side EN/HI, every field editable, correct answer
   as a radio button, and a dropdown to fix any match. Rows that need attention
   are flagged. Controls per row / screen:
   - **✕ delete** a bad question (removes the row); **↩ Undo delete** (in the
     toolbar above the rows) brings back the most recently deleted question —
     click repeatedly to undo further back.
   - **reorder options** — drag the ⠿ handle, or use the **▲/▼** buttons for
     one-click moves. Take English as the reference and put the Hindi options in
     the same order; the correct-answer marker follows the option you move.
   - **→ copy arrow** (between the English and Hindi columns) copies all 4
     English options — and the correct-answer marker — into the Hindi side in
     one click. Handy when an option is identical in both languages (numbers,
     formulas) or as a starting point to hand-translate from.
   - **Show source PDF** — shows a crop of the original PDF, tight to the
     question and its four options (the Question ID / Option ID / Status table
     is deliberately excluded), so you can verify the text against the image.
     The **zoom** slider next
     to it controls the view: drag it **fully left** to see the English and Hindi
     source **side by side**; zoom **in** and it switches to English above the
     question / Hindi below, growing as large as you like (scrolls horizontally).
   - Full question/option text is always shown (fields auto-grow, no scrolling).
   - **✨ AI-match unmatched** — optional local translation to pair the leftover
     questions (see below).
7. **Export**: merged bilingual JSON, or English-only / Hindi-only.
8. **Auto-save & resume**: the whole review session (text, edits, matches, page
   crops) is saved in your browser (IndexedDB) as you work, so closing the tab
   and reopening the app restores exactly where you left off — no re-running the
   PDFs. When you're done with a paper, download the JSON and click **✓ Finish &
   clear** to wipe the saved session so the next paper starts fresh. Everything
   stays on your machine.

Everything is UTF-8. Chemical formulae / math with stacked fractions are the one
weak spot for OCR — those questions are auto-flagged **needsReview** so you can
fix them quickly in the editor.

---

## Setup (one time)

Requires **Node.js 18+**.

```bash
cd exam-json-tool
npm install            # installs mupdf + tesseract.js
npm run setup          # copies libs into public/vendor + downloads OCR data (eng, hin, ~12 MB)
# optional, one-time, for the High-accuracy models checkbox:
npm run setup:best     # also downloads the larger tessdata_best models (~24 MB)
```

To add more languages later (e.g. Bengali, Marathi):

```bash
node scripts/fetch-vendor.mjs eng hin ben mar
```

After `npm run setup`, the app is 100% offline.

## Run

```bash
npm start              # -> http://localhost:5173
```

Open the URL, drop the **English PDF** and the **Hindi PDF**, optionally paste
an **English** and/or **Hindi questions JSON** into the two text boxes, then
click **Extract & Match**. Text-layer PDFs process in seconds; scanned PDFs OCR
in ~1–3 minutes each (all local). Review, then **Download merged JSON**.

- Only have one language? Drop one PDF and tick **Single language**.
- Text still misread? In **Options**: nudge **Render DPI** (200 is the sweet
  spot — higher isn't always better), or tick **High-accuracy models** after
  running `npm run setup:best` once (downloads the larger `tessdata_best`
  models). Anything OCR still gets wrong, fix inline in the review screen.

---

## Output format

The main **"Download JSON (exam format)"** button produces:

```jsonc
[
  {
    "exam_info": {
      "exam_id": "", "exam_display_name": "",        // too specific/curated to auto-derive — fill in by hand
      "paper_name": { "label": "CBT 1", "value": "cbt" },
      "paper_language": "Bilingual",
      "exam_name": "RRB Group D",                     // from the PDF filename
      "cen_number": "CEN 08/2024",                    // from the PDF cover page
      "conducting_body": "Railway Recruitment Board", "conducting_body_short": "RRB",
      "languages": ["en", "hi"],
      "stage": "Stage I", "level": "Level 01",
      "date": "2026-02-02", "year": "2026",
      "test_time": "9:00 AM - 10:30 AM", "shift": "Shift 1",
      "duration_minutes": 90,
      "total_questions": 100,
      "marking_scheme": { "correct": 1, "incorrect": -0.33, "unattempted": 0 },
      "subjects": [ { "subject_name": { "en": "General Science", "hi": "सामान्य विज्ञान" },
                      "subject_code": "general_science", "total_questions": 25 }, "…" ],
      "option_format": ["A", "B", "C", "D"],
      "difficulty_distribution": { "easy": 0, "moderate": 0, "hard": 0 },
      "created_at": "…", "updated_at": "…"
    },
    "sections": [
      {
        "q_number": 1, "q_order": 1, "id": "…", "question_type": "mcq",
        "subject_id": "general_science",
        "question": [{ "type": "text", "value": { "en": "…", "hi": "…" } }],
        "options": [{ "key": "A", "content": [{ "type": "text", "value": { "en": "…", "hi": "…" } }] }, "…"],
        "correct_answer": "D",
        "difficulty": "", "tags": [], "solution": ""
      }
    ]
  }
]
```

Every field the PDF/filename couldn't confidently supply is still present as `""`
(or `null` for numbers) — nothing is guessed. `exam_id`/`exam_display_name` are
always left blank since they're curated identifiers, not something safely
inferred. If your uploaded English JSON has extra fields (`difficulty`, `tags`,
`solution`, or anything else), they pass through **unchanged**; only
`question`/`options`/`correct_answer`/`subject_id` are computed/overridden.

`subject_id` comes from your uploaded JSON if it has one, otherwise from the
PDF's own `Section : …` header on each question (yes — **it is extractable
from the PDF**, via that header line) turned into a slug.

`correct_answer` is the option **letter** (`"A"`–`"D"`), matching the target
schema. The separate **"English (your JSON schema)"** button (only shown when
you've uploaded a JSON) instead gives back your exact original objects with
`correct_answer` as the option's full **text** — use whichever convention you need.

---

## Bulk usage

Process paper-pairs one after another in the same browser tab — the OCR engine
and language data stay cached, so subsequent papers are faster. Each export is a
self-contained JSON named after the PDF.

## How it's structured

```
public/
  index.html, style.css
  js/app.js      UI + mupdf render + Tesseract orchestration
  js/core.js     pure, framework-free extraction + matching logic (also unit-testable in Node)
  vendor/        pdf.js, tesseract.js, wasm cores, traineddata (created by `npm run setup`)
server.mjs       tiny static server (needed so web-workers/wasm can load)
scripts/
  fetch-vendor.mjs   vendoring + language download
  e2e.mjs            Playwright end-to-end test against the sample PDFs
```

## Notes / limits

- **Colour answer detection** relies on the green=correct / red=wrong convention
  used by these answer-key PDFs. For a plain question paper with no colour, the
  options still extract but `correct` will be empty (set it in the review UI).
- **Hindi OCR** (Devanagari) is good but not perfect; the review step is there
  for a reason. English OCR is very clean.
- **Cross-language matching** is **exact** when both PDFs carry a Question ID
  (the newest format) — every question pairs automatically. Without IDs (older
  scanned PDFs) it falls back to lexical matching, which can't pair two
  questions that share no number/formula/English term; those show as
  *unmatched* — pair them with the dropdown, or use the AI translation boost.
- **`Aborted(missing function: ...DotProductSSE...)`** — a known tesseract.js-core
  bug: on some browser/CPU combinations, its auto-detected "relaxed SIMD" WASM
  build is missing a symbol and every OCR call aborts. The app pins a plain
  SIMD build instead (`app.js`'s `TESS.corePath` points at
  `tesseract-core-simd-lstm.wasm.js` directly rather than letting tesseract.js
  probe for the fastest variant), which sidesteps the bug entirely. If you ever
  see this again, hard-refresh the page — it means a stale `app.js` was cached.
