# How to use this (user manual)

This replaces STEP 1-4 of the manual workflow in the parent folder's `README.MD`. Instead of
copy-pasting into `STEP 1 row data index.html`, then into a chat with Gemini, then into
`STEP 3 mixer.html`, then into `translator.js`, then into `STEP 4 mixer.html` - you give it a PDF
plus a solutions file and run one command.

---

## 0. One-time setup

Only needs doing once, ever (already done as of this session, but here for next time / a fresh machine):

1. Open a terminal in this folder (`Testly data processor v2/Row data to pars data/pipeline/`).
2. Install dependencies:
   ```
   npm install
   ```
3. Make sure a `.env` file exists in this folder with a Gemini key (only used for translation
   sanity - the actual solution generation happens outside this tool now, see step 2):
   ```
   GEMINI_API_KEY=your-key-here
   ```
   (This file is git-ignored - it will not get committed.)

---

## 1. Get your PDF(s)

Download the English "Previous Year Paper" review PDF for the exam from your usual source
(testbook), same as you do today. The Hindi PDF is optional but recommended - it doesn't change
any wording (Hindi text still comes from translation, not the Hindi PDF - see "Known limitations"
below), but it gives you a free double-check that every correct answer was read correctly.

---

## 2. Generate the solutions file

Open `GEMINI_PROMPT.md`, attach the English PDF in Gemini/AI Studio, paste that prompt, and save
the JSON response as a file, e.g. `solutions.json`. It looks like:

```json
[
  {
    "q_number": 1,
    "difficulty": "easy",
    "tags": ["Electrolytic Refining", "Electrochemistry", "Anode", "Metallurgy"],
    "solution": "In electrolytic refining, the impure metal is made the anode. Oxidation at the anode dissolves the impure metal into the electrolyte as ions, while pure metal is deposited at the cathode. Therefore, the correct option is D."
  }
]
```

`q_number` is the question's position in the PDF (1st question = 1, 2nd = 2, ...), not testbook's
internal "Question ID" field - some PDFs don't print one, but Gemini can always count questions in
order, so that's how the pipeline matches your solutions back to the right question in step 3.

If a long paper causes Gemini to truncate its answer, just run the prompt again per-section
instead (see the note at the top of `GEMINI_PROMPT.md`) and combine the arrays into one file - or
even run the pipeline once per section's worth of solutions, since step 3 only warns about
questions still missing a solution rather than failing.

---

## 3. Run it

```
node run.js "path/to/English.pdf" --solutions solutions.json --hindi "path/to/Hindi.pdf"
```

(Drop `--hindi ...` if you only have the English PDF. `--solutions` is optional too - omit it and
every question's `difficulty`/`tags`/`solution` will just come out blank, to fill in later.)

Everything it produces goes into `out/<pdf-name>/`:

| File | What it is |
|---|---|
| `01_extracted.json` | Every question, options, and the correct answer - read straight off the PDF |
| `03_translated.json` | Hindi translations of question/options/solution |
| `cross_validation_warnings.json` | Only if you passed `--hindi` - any mismatch between what the English and Hindi PDFs say is correct |
| `<PDF name> en.json` | **The finished file** - same name as the source PDF (see `Working directry/Group D Final/` for the target shape), same shape as `Working directry/Final ready file.json` |

---

## 4. Check the warnings it prints

While running, it will print warnings like this if anything needs a human look:

- **"ambiguous answer-icon detection"** - it couldn't tell which option was marked correct for a
  question. Open `01_extracted.json`, find that `questionId`, and fill in the answer by hand
  (open the PDF to that question and look at the tick icon).
- **"blank question/option ... likely an equation rendered as an image"** - a handful of
  questions have their math expression as an image in the PDF rather than text (you'll have seen
  this yourself in the STEP 1 tool too, for options like fraction/root expressions). Open the PDF,
  read the actual question/option, and type it into `01_extracted.json` by hand before continuing.
- **"question(s) (by position) ... not found in the solutions file"** - your solutions file is
  missing some question numbers (or the sections were split and the `q_number`s don't continue
  correctly across runs - see `GEMINI_PROMPT.md`). Those questions will just have blank
  `difficulty`/`tags`/`solution` in the final file.
- **Cross-validation warnings** (only with `--hindi`) - the English and Hindi PDFs disagreed on
  which option is correct for a question. Rare, but worth a manual check if it happens.

If you fix something in `01_extracted.json`, just run the same `node run.js ...` command again -
it'll pick up your edits rather than starting over. To add more solutions later (e.g. after
running the prompt on another section), just re-run with an updated `--solutions` file - already-
translated questions are only re-translated if you delete `03_translated.json`.

---

## 5. Fill in exam details (optional)

A few fields can't be read reliably off the PDF (CEN number, full board name, stage/level). If you
want these in the final file, make a small JSON file, e.g. `myexam-config.json`:

```json
{
  "cenNumber": "CEN 08/2024",
  "conductingBody": "Railway Recruitment Boards",
  "conductingBodyShort": "RRB",
  "stage": "Stage I",
  "level": "Level 01"
}
```

and pass it in:

```
node run.js "English.pdf" --solutions solutions.json --config myexam-config.json
```

(You can also just open the final `<PDF name> en.json` afterward and edit `exam_info` directly by
hand - same end result, whichever's easier.)

---

## 6. Use the result

`<PDF name> en.json` is in the same shape as `Working directry/Final ready file.json` - drop it
wherever you'd normally put that (e.g. as a `data.json` for one of the question-maker apps, or
into `Final questions` / `final`).

---

## Known limitations (by design, not bugs)

- **A few questions with math/formula images will have blank text** - the PDF stores those as
  pictures, not readable text. You fill them in once by hand; see step 4.
- **Superscripts/subscripts and simple exponents (m², H₂O, `$5^{3x+2}$`) are reconstructed
  automatically** - see "Superscripts, subscripts, and math" in `README.md` if you want the detail.
  If you write LaTeX yourself in a solution (via `GEMINI_PROMPT.md`), wrap it in `$...$` and it'll
  be picked up and marked the same way.
- **Hindi wording is machine-translated, not lifted from the official Hindi PDF** - the Hindi PDF's
  own text turned out to be corrupted at the font level (some characters come out as garbage no
  matter how it's read), so this pipeline still translates from the clean English text, same as
  `translator.js` always did. The Hindi PDF is only used to double-check answers, not wording.
