// PDF -> "<PDF name> en.json" pipeline.
//
// Usage:
//   node run.js <english.pdf> --solutions <solutions.json> [--hindi <hindi.pdf>] [--config <config.json>] [--out <dir>] [--force]
//
// `--solutions` points at a JSON array of { q_number, difficulty, tags, solution }
// (see GEMINI_PROMPT.md for the prompt used to generate it - typically by pasting the
// PDF straight into Gemini/AI Studio yourself, rather than this pipeline calling the API).
// q_number is the question's 1-based position in the PDF, not testbook's internal
// "Question ID" - some PDFs don't print one, but position is always available.
//
// Runs in checkpointed stages under --out (default ./out/<slug>/). Each
// stage's file is safe to hand-edit before re-running - if a checkpoint
// already exists it is reused instead of regenerated, unless --force is
// passed. Delete a specific checkpoint file to force just that stage (and
// everything after it) to rerun.
const fs = require("fs");
const path = require("path");

const { extractPdf } = require("./src/extractPdf");
const { loadManualSolutions, applyManualSolutions } = require("./src/loadManualSolutions");
const { translateToHindi, translateTexts } = require("./src/translateToHindi");
const { crossValidatePdfs } = require("./src/crossValidatePdfs");
const { buildFinal } = require("./src/buildFinal");
const { slugify } = require("./src/subjectCodes");

function parseArgs(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--hindi") args.hindi = argv[++i];
    else if (a === "--solutions") args.solutions = argv[++i];
    else if (a === "--config") args.config = argv[++i];
    else if (a === "--out") args.out = argv[++i];
    else if (a === "--force") args.force = true;
    else args._.push(a);
  }
  return args;
}

function loadCheckpoint(file) {
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, "utf-8"));
}

function writeCheckpoint(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2), "utf-8");
  console.log(`  Wrote ${file}`);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const enPdfPath = args._[0];
  if (!enPdfPath) {
    console.error(
      "Usage: node run.js <english.pdf> --solutions <solutions.json> [--hindi <hindi.pdf>] [--config <config.json>] [--out <dir>]",
    );
    process.exit(1);
  }

  const config = args.config ? JSON.parse(fs.readFileSync(args.config, "utf-8")) : {};
  const enPdfBaseName = path.basename(enPdfPath, ".pdf");
  const outDir = args.out || path.join(__dirname, "out", slugify(enPdfBaseName));
  fs.mkdirSync(outDir, { recursive: true });
  const ckpt = (name) => path.join(outDir, name);
  const force = !!args.force;

  // Stage 1: extract + detect correct answers.
  let extracted = force ? null : loadCheckpoint(ckpt("01_extracted.json"));
  if (!extracted) {
    console.log("[1/4] Extracting questions + detecting correct answers from the English PDF...");
    extracted = await extractPdf(enPdfPath);
    const ambiguous = extracted.questions.filter((q) => q.ambiguousAnswerDetection);
    if (ambiguous.length > 0) {
      console.warn(
        `  WARNING: ${ambiguous.length} question(s) had ambiguous answer-icon detection - review these by hand:`,
      );
      ambiguous.forEach((q) => console.warn(`    - ${q.questionId}: ${q.question.slice(0, 70)}`));
    }
    const missingText = extracted.questions.filter(
      (q) => q.questionTextMissing || q.optionTextMissing,
    );
    if (missingText.length > 0) {
      console.warn(
        `  WARNING: ${missingText.length} question(s) have a blank question/option - likely an ` +
          `equation rendered as an image in the source PDF rather than text - fill these in by hand:`,
      );
      missingText.forEach((q) =>
        console.warn(
          `    - ${q.questionId}: question=${q.questionTextMissing ? "MISSING" : "ok"}, options=${q.optionTextMissing ? "some MISSING" : "ok"}`,
        ),
      );
    }
    writeCheckpoint(ckpt("01_extracted.json"), extracted);
  } else {
    console.log("[1/4] Using existing 01_extracted.json checkpoint.");
  }

  // Stage 2: merge in the manually/Gemini-chat-provided difficulty/tags/solution
  // file, matched by q_number (position in the PDF). No API calls happen here.
  let withSolutions;
  if (!args.solutions) {
    console.warn(
      "[2/4] No --solutions file supplied - difficulty/tags/solution will be left blank. " +
        "See GEMINI_PROMPT.md for the prompt to generate one.",
    );
    withSolutions = extracted.questions.map((q) => ({ ...q, difficulty: null, tags: [], solution: "" }));
  } else {
    console.log(`[2/4] Merging solutions from ${args.solutions}...`);
    const manualSolutions = loadManualSolutions(args.solutions);
    const { merged, missing } = applyManualSolutions(extracted.questions, manualSolutions);
    withSolutions = merged;
    if (missing.length > 0) {
      console.warn(
        `  WARNING: ${missing.length} question(s) (by position) were not found in the solutions file:`,
      );
      missing.forEach((n) => console.warn(`    - q${n}`));
    }
  }

  // Stage 3: translate to Hindi (question/options/solution + distinct subject names).
  let translated = force ? null : loadCheckpoint(ckpt("03_translated.json"));
  if (!translated) {
    console.log("[3/4] Translating to Hindi...");
    const translations = await translateToHindi(withSolutions);

    const distinctSubjects = [...new Set(withSolutions.map((q) => q.subjectRaw))];
    const subjectHiTexts = await translateTexts(distinctSubjects);
    const subjectNameHiMap = {};
    withSolutions.forEach((q) => {
      const idx = distinctSubjects.indexOf(q.subjectRaw);
      subjectNameHiMap[q.subjectId] = subjectHiTexts[idx];
    });

    translated = { translations, subjectNameHiMap };
    writeCheckpoint(ckpt("03_translated.json"), translated);
  } else {
    console.log("[3/4] Using existing 03_translated.json checkpoint.");
  }

  // Stage 3b (optional): cross-check correct-answer detection against the Hindi PDF.
  if (args.hindi) {
    let warnings = force ? null : loadCheckpoint(ckpt("cross_validation_warnings.json"));
    if (!warnings) {
      console.log("  Cross-validating correct answers against the Hindi PDF...");
      warnings = await crossValidatePdfs(enPdfPath, args.hindi);
      writeCheckpoint(ckpt("cross_validation_warnings.json"), warnings);
    } else {
      console.log("  Using existing cross_validation_warnings.json checkpoint.");
    }
    if (warnings.length > 0) {
      console.warn(`  WARNING: ${warnings.length} cross-validation issue(s) - review before publishing:`);
      warnings.forEach((w) => console.warn(`    - ${JSON.stringify(w)}`));
    } else {
      console.log("  Cross-validation clean: both PDFs agree on every question.");
    }
  }

  // Stage 4: assemble the final exam_info + sections document, named after the PDF.
  console.log("[4/4] Building final output...");
  const final = buildFinal({
    examMeta: extracted.examMeta,
    questions: withSolutions,
    translations: translated.translations,
    subjectNameHiMap: translated.subjectNameHiMap,
    config,
  });
  const finalPath = ckpt(`${enPdfBaseName} en.json`);
  writeCheckpoint(finalPath, final);

  console.log(`\nDone. Final output: ${finalPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
