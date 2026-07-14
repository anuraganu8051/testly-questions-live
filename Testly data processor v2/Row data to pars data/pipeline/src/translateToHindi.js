// Adapted from ../translator.js: same Google Apps Script webhook (Google
// Translate under the hood), same batching/rate-limiting, but reading
// questions from a normal array/file instead of a hardcoded `myQuestions`
// const pasted in by hand.
require("dotenv").config();

const { loadCache, saveCache } = require("./translateCache");

const SCRIPT_URL =
  process.env.TRANSLATE_SCRIPT_URL ||
  "https://script.google.com/macros/s/AKfycbwrcPo7XetWf_RC7hXKuZrnrln2yuZ0RJF0gyYptJ8sofbIFsuvDxtH8aRAMnEq2ICL/exec";

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

// Chemical formulas / functional groups (e.g. "-OH", "NaOH", "CO2") read as a
// single symbolic token, not a sentence - Google Translate happily
// transliterates them into Hindi phonetics instead ("-OH" -> "ओह"), which is
// wrong. Detect these and pass them through untranslated instead. A long run
// of lowercase letters means it's a real word/phrase (e.g. "Ethanol",
// "Both anode and cathode") and should still be translated normally.
function isFormulaLike(text) {
  const trimmed = (text || "").trim();
  if (!trimmed || /\s/.test(trimmed)) return false;
  if (!/^[-+]?[A-Za-z0-9()]+$/.test(trimmed)) return false;
  if (/[a-z]{3,}/.test(trimmed)) return false;
  return /[0-9]/.test(trimmed) || /[A-Z]{2,}/.test(trimmed) || /^[-+]/.test(trimmed);
}

// Splits a string around any inline "$...$" LaTeX segments (from
// extractPdf.js's superscript reconstruction, or typed directly into a
// manually-provided solution) so the math can be kept out of translation -
// Google Translate mangles LaTeX syntax (backslashes, braces) if you feed it
// the whole string.
function splitMathSegments(text) {
  const parts = (text || "").split(/(\$[^$]+\$)/g).filter((p) => p !== "");
  if (parts.length === 0) return [{ type: "text", value: "" }];
  return parts.map((p) => ({ type: /^\$[^$]+\$$/.test(p) ? "math" : "text", value: p }));
}

/** Low-level: translate an arbitrary list of strings to Hindi, in order. */
async function translateTexts(texts) {
  if (texts.length === 0) return [];

  // Each input string may itself contain math segments to protect and/or be
  // a formula-like token to pass through untranslated - break every entry
  // into its translatable/pass-through pieces up front, so only one webhook
  // call is needed no matter how many "$...$" segments show up.
  const perTextParts = texts.map(splitMathSegments);

  // Google Translate trims leading/trailing whitespace off whatever it's
  // given, which would otherwise swallow the space/newline sitting right at
  // a text/math seam (e.g. "base 5: $125^..." losing the space before "$").
  // Send just the trimmed core for translation and glue the original
  // surrounding whitespace back on afterward.
  const cache = loadCache();
  const pending = new Set();
  perTextParts.forEach((parts) => {
    parts.forEach((part) => {
      if (part.type !== "text" || isFormulaLike(part.value)) return;
      const leading = part.value.match(/^\s*/)[0];
      const trailing = leading.length < part.value.length ? part.value.match(/\s*$/)[0] : "";
      part.leading = leading;
      part.trailing = trailing;
      part.core = part.value.slice(leading.length, part.value.length - trailing.length);
      if (!(part.core in cache)) pending.add(part.core);
    });
  });

  // A duplicate string (e.g. "None of these" repeated across questions in
  // the same chunk) is only ever queued once here.
  const toTranslate = [...pending];
  if (toTranslate.length > 0) {
    const response = await fetch(SCRIPT_URL, {
      method: "POST",
      body: JSON.stringify({ texts: toTranslate, target: "hi" }),
    });
    const result = await response.json();
    if (result.error) throw new Error(`Translate webhook error: ${result.error}`);
    toTranslate.forEach((text, idx) => {
      cache[text] = result.translations[idx];
    });
    saveCache();
  }

  return perTextParts.map((parts) =>
    parts
      .map((part) => {
        if (part.type === "math" || isFormulaLike(part.value)) return part.value;
        return part.leading + cache[part.core] + part.trailing;
      })
      .join(""),
  );
}

/**
 * @param {Array} questions - each needs .question, .options[].en (4), .solution
 * @param {object} [opts]
 * @param {number} [opts.chunkSize]
 * @param {number} [opts.delayMs]
 */
async function translateToHindi(questions, { chunkSize = 10, delayMs = 2000 } = {}) {
  const results = new Array(questions.length);

  for (let i = 0; i < questions.length; i += chunkSize) {
    const chunk = questions.slice(i, i + chunkSize);
    console.log(
      `  Translating chunk ${Math.floor(i / chunkSize) + 1} of ${Math.ceil(questions.length / chunkSize)}...`,
    );

    const batchTexts = [];
    chunk.forEach((q) => {
      batchTexts.push(q.question);
      q.options.forEach((o) => batchTexts.push(o.en));
      batchTexts.push(q.solution || "");
    });

    const translated = await translateTexts(batchTexts);
    let pointer = 0;
    chunk.forEach((q, chunkIdx) => {
      const question_hi = translated[pointer++];
      const options_hi = q.options.map(() => translated[pointer++]);
      const solution_hi = translated[pointer++];
      results[i + chunkIdx] = { question_hi, options_hi, solution_hi };
    });

    if (i + chunkSize < questions.length) {
      await delay(delayMs);
    }
  }

  return results;
}

module.exports = { translateToHindi, translateTexts };
