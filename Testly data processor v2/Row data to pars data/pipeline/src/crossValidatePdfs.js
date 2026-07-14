const { extractPdf } = require("./extractPdf");
const { matchBilingual } = require("./matchBilingual");

/**
 * Optional QA pass: independently detects the correct answer from the
 * Hindi PDF too (matched to the English questions by Question ID / Option
 * ID) and reports any question where the two color-detection passes
 * disagree, or where a question in the English PDF has no match in the
 * Hindi PDF. Does not affect the final output content - Hindi wording still
 * comes from translateToHindi.js - this is purely a second, independent
 * check on the correct-answer detection.
 */
async function crossValidatePdfs(enPdfPath, hiPdfPath) {
  console.log("  Cross-checking against Hindi PDF's own answer key...");
  const enResult = await extractPdf(enPdfPath);
  const hiResult = await extractPdf(hiPdfPath);
  const { warnings } = matchBilingual(enResult, hiResult);
  return warnings;
}

module.exports = { crossValidatePdfs };
