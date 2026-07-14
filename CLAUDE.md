# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

A content-production toolkit for building quiz/question-bank JSON data for the "Testly" apps.
Everything now lives under one project, `Testly Data Processor v3/`, which bundles four
sub-projects covering the manual multi-stage pipeline: raw text/PDF → parsed JSON →
+solutions/tags → +Hindi translation → +explanations → final consumer-ready JSON, plus the
Firestore upload step.

There is no repo-root package.json, linter, or test suite. Each sub-project below has its own
`package.json` where relevant.

## One unified local web server

Two of the four sub-projects are static browser apps served by a single Node server (only
core Node modules, no deps of its own):

```
cd "Testly Data Processor v3/PDF scanner/exam-json-tool"
npm install && npm run setup   # first time only — vendors mupdf-wasm + tesseract + traineddata
npm start                       # http://localhost:5173 (auto-falls back to the next port if busy)
```

This one process serves all three URLs:
- `http://localhost:5173/` — **PDF scanner** (`exam-json-tool`) itself, unchanged.
- `http://localhost:5173/data-processor-v2/` — the STEP 1/3/4/N pipeline tools from
  `Testly data processor v2/Row data to pars data/*.html`.
- `http://localhost:5173/quiz-maker-v2/` — `Testly Quiz question maker v2` (fetches its own
  `data.json` relative to that mount).

The mount points are defined in `exam-json-tool/server.mjs` (`MOUNTS` array) as plain static
file roots pointed at the sibling folders — no build step, no proxying, just path resolution.

## The four sub-projects under `Testly Data Processor v3/`

- **`PDF scanner/exam-json-tool/`** — offline browser tool that turns scanned/text-layer
  bilingual (EN/HI) RRB exam PDFs into JSON, using mupdf-wasm for rendering, Tesseract.js for
  OCR, and pixel-colour sampling for answer-key detection. See its own
  `Testly Data Processor v3/PDF scanner/CLAUDE.md` for the full workflow, extraction prompts,
  and output schema — that doc is unaffected by this reorg (still `npm start` → `:5173`).
- **`exam-uploader-firestore/`** — plain Node CLI (`node index.js`, no web UI, no server) that
  reads local JSON and pushes it into Firestore via `firebase-admin`. Has its own independent
  nested git repo. **Note:** its `service-account.json` (a live Firebase Admin credential) is
  committed to that nested repo's history — worth rotating/scrubbing separately; unrelated to
  this reorg.
- **`Testly data processor v2/Row data to pars data/`** — the STEP 1/3/4/N raw-text → parsed →
  merged → bilingual JSON pipeline tools, plus a `pipeline/` Node CLI (PDF-based variant of the
  same idea, uses Gemini). Each `STEP *.html` file is fully self-contained (inline `<script>`,
  no external deps) — still openable directly via `file://`, or via the unified server's
  `/data-processor-v2/` mount. See `README.MD` in that folder for the step-by-step workflow.
- **`Testly Quiz question maker v2/`** — renders `allTests` → `topicMap` (keyed by
  `test.topics[0]`) with English + Hindi questions side by side, **plus an in-page editor**:
  paste a `[{question_id, explanation_en, explanation_hi}]` JSON blob, "Merge & Update UI"
  patches matching questions in place by `question_id`, "Copy New JSON" serializes the whole
  (possibly edited) `allTests` back to the clipboard. This is how explanations get folded back
  into a `data.json` by hand without touching the file system — kept specifically for this.

## Data model — read carefully, it is NOT consistent across stages

The question JSON schema changes shape as data moves through the pipeline; don't assume one
schema fits every file in the repo:

- **Consumer-facing schema** (what `Testly Quiz question maker v2` and `Final questions`/
  `final`/`data.json` files use): top-level array of test objects (`test_id`, `subject`,
  `test_name`, `hindi_test_name`, `topics`, `question` + `hindi_question`). Each question has
  `question_id`, `subject`, `question`, `options` (array), `answer` (the **full text** of the
  correct option, not a letter), and an optional `explanation`.
- **Early "row data" / Gemini-oriented schema** (e.g. `Testly data processor v2` pipeline
  outputs, `PDF scanner` exports): uses `correct_answer` holding a **letter** (`"A"`–`"D"`)
  instead of `answer` holding option text, plus extra fields like `difficulty` and `tags`.

When writing code that touches question JSON, check the specific file's shape first rather than
assuming — a script written against one schema will silently produce wrong `answer`/
`correct_answer` values against the other.
