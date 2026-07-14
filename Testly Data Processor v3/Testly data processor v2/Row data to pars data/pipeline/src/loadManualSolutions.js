const fs = require("fs");

/**
 * Loads a manually-provided (or Gemini-chat-generated) solutions file:
 * a JSON array of { q_number, difficulty, tags, solution }, matched back
 * onto extracted questions by POSITION (the 1st question in the PDF is
 * q_number 1, the 2nd is 2, ...) rather than testbook's internal "Question ID"
 * field - some PDFs don't print one, but ordering is always available.
 *
 * Accepts a bare number ("1", 1) or a full section-style id ending in
 * "_q<N>" (e.g. "rrb_group_d_..._q1"), so either the plain prompt output or
 * an id copied from an existing final json works.
 */
function extractQNumber(value) {
  if (value === undefined || value === null) return null;
  if (typeof value === "number") return value;
  const str = String(value).trim();
  const suffixMatch = str.match(/q(\d+)\s*$/i);
  if (suffixMatch) return parseInt(suffixMatch[1], 10);
  const bareMatch = str.match(/^(\d+)$/);
  return bareMatch ? parseInt(bareMatch[1], 10) : null;
}

function loadManualSolutions(filePath) {
  const raw = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  const byQNumber = new Map();
  raw.forEach((item) => {
    const n = extractQNumber(item.q_number !== undefined ? item.q_number : item.question_id);
    if (n != null) byQNumber.set(n, item);
  });
  return byQNumber;
}

/** Merges manual solutions onto extracted questions; returns { merged, missing (1-based q_numbers not found in the file) }. */
function applyManualSolutions(questions, byQNumber) {
  const missing = [];
  const merged = questions.map((q, idx) => {
    const qNumber = idx + 1;
    const manual = byQNumber.get(qNumber);
    if (!manual) {
      missing.push(qNumber);
      return { ...q, difficulty: null, tags: [], solution: "" };
    }
    return {
      ...q,
      difficulty: manual.difficulty || null,
      tags: Array.isArray(manual.tags) ? manual.tags : [],
      solution: manual.solution || "",
    };
  });
  return { merged, missing };
}

module.exports = { loadManualSolutions, applyManualSolutions };
