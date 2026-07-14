# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

A content-production toolkit for building quiz/question-bank JSON data for the "Testly" apps
(Quiz and PYQ variants). There is no single application here — it's a collection of standalone
static HTML/JS tools (no build step, no framework) plus one small Node.js CLI script, all working
on JSON question data as it moves through a manual multi-stage pipeline: raw text → parsed JSON →
+solutions/tags → +Hindi translation → +explanations → final consumer-ready JSON.

There is no package.json, linter, or test suite at the repo root. Only `testly-data-processor/`
has its own `package.json` (and its `test/` folder holds sample data files, not automated tests).

## Running things

**Static "question maker" viewers** (`TESTLY quiz question maker/`, `Testly PYQ question maker/`,
`Testly Quiz question maker v2/`): each is `index.html` + `script.js` + `style.css` that
`fetch("data.json")` from its own folder. Because of the `fetch`, opening `index.html` directly via
`file://` will fail in most browsers — serve the folder over HTTP instead, e.g. from inside the
folder:
```
npx serve .
# or
python -m http.server
```

**Pipeline tools** (`Testly data processor v2/Row data to pars data/*.html`): each `STEP *.html`
file is fully self-contained (inline `<script>`, no external deps) — just open it directly in a
browser, no server needed.

**Gemini explanation generator** (`testly-data-processor/`):
```
cd testly-data-processor
npm install
node index.js
```
Requires a `GEMINI_API_KEY` in `testly-data-processor/.env` (dotenv). Reads `input.json`, writes
`output_with_explanations.json`, saving progress after every test set so it can be safely re-run
after a crash (already-present, non-empty `explanation` fields are skipped). Calls are throttled
with a 4.5s delay to stay under the Gemini free-tier rate limit — don't remove/shrink that delay
without checking the tier's RPM limit.

## The three question-maker apps

All three share the same shape (`allTests` array → `topicMap` keyed by `test.topics[0]` → render
selected topic's questions), but diverge slightly:

- **`TESTLY quiz question maker/`** — simplest: renders English + Hindi questions side by side
  from `test.question` / `test.hindi_question`.
- **`Testly PYQ question maker/`** — subject + language dropdowns instead of EN/HI side-by-side;
  reads `question_0`, `question_1`, ... arrays keyed by index into `testData.subjects`; renders
  KaTeX math (`$...$` / `$$...$$`, loaded from CDN) and images. Question/option text can embed
  `<break_point>filename.png<break_point>` segments — `renderContent()` splits on `<break_point>`
  and resolves any `.png`-suffixed segment through `images/imageMap.js` (`imageMap[key]` →
  `images/<file>`); anything not found renders as a red "Missing image" marker.
- **`Testly Quiz question maker v2/`** — same rendering as the first app, plus an in-page editor:
  paste a `[{question_id, explanation_en, explanation_hi}]` JSON blob, "Merge & Update UI" patches
  matching questions in `allTests` in place by `question_id`, "Copy New JSON" serializes the whole
  (possibly edited) `allTests` back to the clipboard. This is how explanations get folded back into
  a `data.json` by hand without touching the file system.

When editing one of these apps, check whether the same fix is needed in the others — they were
forked from each other rather than sharing code, so drift is expected but bugs are often present
in more than one copy.

## The manual data pipeline

`Testly data processor v2/Row data to pars data/README.MD` documents the intended workflow:

1. **STEP 1** (`STEP 1 row data index.html`) — paste raw exam text, parse into question JSON
   (`parseData()` / `formatSubjectId()`).
2. **STEP 2** — get `solution`/`tags`/etc. from Gemini manually (outside this repo).
3. **STEP 3** (`STEP 3 JSON row + solution mixer.html`) — merge the row JSON with the
   solution JSON (`mergeData()`).
4. **STEP 4** (`STEP 4 en + hi final mixer.html`) — merge English + Hindi-translated JSON into the
   bilingual shape the viewer apps expect.
5. **STEP N** (`STEP N json mixer.html`) — generic merge utility, used as needed outside the
   numbered steps.
6. `translator.js` (Node script, run as `node translator.js`) — translates English question JSON to
   Hindi.

`STEPS/` and `Working directry/` under that folder hold real intermediate artifacts from past runs
(one file per pipeline stage) — useful as reference examples of each stage's expected input/output
shape, not code to execute.

## Data model — read carefully, it is NOT consistent across stages

The question JSON schema changes shape as data moves through the pipeline; don't assume one
schema fits every file in the repo:

- **Consumer-facing schema** (what the three question-maker apps and `Final questions`/`final`/
  `data.json` files use): top-level array of test objects
  (`test_id`, `subject`/`subjects`, `test_name`/`title`, `hindi_test_name`, `topics`/
  `hindi_topics`, and either `question` + `hindi_question`, or `question_0`, `question_1`, ...
  arrays). Each question has `question_id`, `subject`, `question`, `options` (array), `answer`
  (the **full text** of the correct option, not a letter), and an optional `explanation`.
- **Early "row data" / Gemini-oriented schema** (e.g. `meta.js`, `testly-data-processor` input):
  uses `correct_answer` holding a **letter** (`"A"`–`"D"`) instead of `answer` holding option text,
  plus extra fields like `difficulty` and `tags`.

When writing code that touches question JSON, check the specific file's shape first rather than
assuming — a script written against one schema will silently produce wrong `answer`/
`correct_answer` values against the other.

## Images and math

- Images referenced by question/option text live in each app's own `images/` folder, keyed by
  `images/imageMap.js` (`{ key: "filename.png" }`), and referenced from JSON via the
  `<break_point>key.png<break_point>` convention (see `Testly PYQ question maker/script.js`,
  `renderContent()`).
- Math is authored as KaTeX-flavored LaTeX (`$...$` inline, `$$...$$` display), rendered client-side
  via `katex` + `auto-render` + `mhchem` loaded from CDN in `Testly PYQ question maker/index.html`.
