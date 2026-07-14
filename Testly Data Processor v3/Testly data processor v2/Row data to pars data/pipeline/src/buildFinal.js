// Any inline "$...$" (from extractPdf.js's superscript reconstruction, or
// typed directly into a manually-provided solution) marks the block as LaTeX
// so the app's renderer knows to run it through a math renderer.
function containsLatex(text) {
  return /\$[^$]+\$/.test(text || "");
}

function textBlock(en, hi) {
  const block = { type: "text" };
  if (containsLatex(en) || containsLatex(hi)) block.latex = "true";
  block.value = { en: en || "", hi: hi || "" };
  return [block];
}

// Like slugify() but also collapses punctuation such as "/" (e.g. "CEN 08/2024") into a
// separator instead of dropping it silently, so "CEN 08/2024" -> "cen_08_2024" not "cen_082024".
function slugifyLoose(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

// Matches the id scheme used in Working directry/Group D Final/*.json, e.g.
// "rrb_group_d_cbt_2025_12_01_shift_1_cen_08_2024_en".
function defaultExamId(examMeta, config) {
  if (config.examId) return config.examId;
  const dateUnderscored = examMeta.testDate
    ? examMeta.testDate.split("/").reverse().join("_") // DD/MM/YYYY -> YYYY_MM_DD
    : null;
  const parts = [
    examMeta.examShortName ? slugifyLoose(examMeta.examShortName) : "exam",
    "cbt",
    dateUnderscored,
    examMeta.shift ? slugifyLoose(examMeta.shift) : null,
    config.cenNumber ? slugifyLoose(config.cenNumber) : null,
    "en",
  ].filter(Boolean);
  return parts.join("_").replace(/_+/g, "_");
}

/**
 * @param {object} args
 * @param {object} args.examMeta - from extractPdf()
 * @param {Array} args.questions - from generateSolutions() (English + solution/difficulty/tags)
 * @param {Array} args.translations - parallel array from translateToHindi() (question_hi/options_hi/solution_hi)
 * @param {Record<string,string>} args.subjectNameHiMap - subject_id -> Hindi section name
 * @param {object} [args.config] - manual overrides (examId, examDisplayName, cenNumber,
 *   conductingBody, conductingBodyShort, examName, shortName, stage, level, languages)
 */
function buildFinal({ examMeta, questions, translations, subjectNameHiMap, config = {} }) {
  const examId = defaultExamId(examMeta, config);

  const subjectOrder = [];
  const subjectCounts = new Map();
  questions.forEach((q) => {
    if (!subjectCounts.has(q.subjectId)) {
      subjectOrder.push(q.subjectId);
      subjectCounts.set(q.subjectId, { subjectRaw: q.subjectRaw, count: 0 });
    }
    subjectCounts.get(q.subjectId).count += 1;
  });

  const subjects = [
    {
      subject_name: { en: "Full Test", hi: subjectNameHiMap?.__full_test__ || "संपूर्ण परीक्षा" },
      subject_code: "full_test",
      total_questions: questions.length,
    },
    ...subjectOrder.map((subjectId) => {
      const { subjectRaw, count } = subjectCounts.get(subjectId);
      return {
        subject_name: { en: subjectRaw, hi: subjectNameHiMap?.[subjectId] || "" },
        subject_code: subjectId,
        total_questions: count,
      };
    }),
  ];

  const difficultyDistribution = { easy: 0, moderate: 0, hard: 0 };
  questions.forEach((q) => {
    if (q.difficulty && difficultyDistribution[q.difficulty] !== undefined) {
      difficultyDistribution[q.difficulty] += 1;
    }
  });

  const dateIso = examMeta.testDate
    ? examMeta.testDate.split("/").reverse().join("-") // DD/MM/YYYY -> YYYY-MM-DD
    : null;

  const exam_info = {
    exam_id: examId,
    exam_display_name:
      config.examDisplayName ||
      [examMeta.examShortName, dateIso, examMeta.shift].filter(Boolean).join(" | "),
    paper_name: { label: "CBT", value: "cbt" },
    paper_language: "English",
    exam_name: config.examName || examMeta.examShortName || null,
    short_name: config.shortName || examMeta.examShortName || null,
    cen_number: config.cenNumber || null,
    conducting_body: config.conductingBody || null,
    conducting_body_short: config.conductingBodyShort || null,
    languages: config.languages || ["en", "hi"],
    stage: config.stage || null,
    level: config.level || null,
    date: dateIso,
    year: dateIso ? dateIso.slice(0, 4) : null,
    test_time: examMeta.testTime || null,
    shift: examMeta.shift || null,
    duration_minutes: examMeta.durationMinutes || null,
    total_questions: questions.length,
    marking_scheme: examMeta.markingScheme,
    subjects,
    option_format: ["A", "B", "C", "D"],
    difficulty_distribution: difficultyDistribution,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  const sections = questions.map((q, i) => {
    const t = translations[i];
    const qNumber = i + 1;
    return {
      q_number: qNumber,
      q_order: qNumber,
      id: `${examId}_q${qNumber}`,
      question_type: q.questionType,
      subject_id: q.subjectId,
      question: textBlock(q.question, t.question_hi),
      options: q.options.map((opt, optIdx) => ({
        key: opt.letter,
        content: textBlock(opt.en, t.options_hi[optIdx]),
      })),
      correct_answer: q.correctLetter,
      difficulty: q.difficulty,
      tags: q.tags,
      solution: textBlock(q.solution, t.solution_hi),
    };
  });

  return [{ exam_info, sections }];
}

module.exports = { buildFinal };
