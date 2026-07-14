// Known section-name -> subject_code mappings seen across RRB/SSC style testbook PDFs.
// Anything not listed here falls back to a plain slugify of the section name.
const KNOWN_SUBJECT_CODES = {
  "general science": "general_science",
  mathematics: "mathematics",
  "general intelligence and reasoning": "general_intelligence_reasoning",
  "general awareness and current affairs": "general_awareness_current_affairs",
  reasoning: "reasoning",
  "general awareness": "general_awareness",
};

function slugify(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\s+/g, "_");
}

function subjectCodeFor(sectionName) {
  if (!sectionName) return null;
  const key = sectionName.trim().toLowerCase();
  if (KNOWN_SUBJECT_CODES[key]) return KNOWN_SUBJECT_CODES[key];
  return slugify(sectionName);
}

module.exports = { subjectCodeFor, slugify };
