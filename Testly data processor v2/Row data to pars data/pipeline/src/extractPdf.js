const fs = require("fs");
const { createCanvas } = require("@napi-rs/canvas");
const { subjectCodeFor } = require("./subjectCodes");

// Calibrated against testbook's "Previous Year Paper" review-PDF template (see
// Row data to pars data/samples/*.pdf). The correct/incorrect tick icon sits a
// fixed offset to the left of each option's "A./B./C./D." text, vertically
// centered a couple points above the text baseline. If testbook changes their
// export template these constants will need recalibrating (crop a screenshot
// region around an option row and eyeball where the icon actually lands -
// see the pipeline README for the crop-and-view calibration recipe).
const RENDER_SCALE = 2;
const ICON_X_OFFSET_PT = 14;
const ICON_Y_OFFSET_PT = 2;
const ICON_SEARCH_RADIUS_PX = 14;
const MIN_SATURATION = 40;

const META_LABELS = new Set([
  "question type",
  "question id",
  "option 1 id",
  "option 2 id",
  "option 3 id",
  "option 4 id",
  "status",
  "chosen option",
]);

function isBlank(str) {
  return !str || !str.trim();
}

// Testbook renders superscripts/subscripts (m*2*, H*2*O, 5^(3x+4)) as a
// separate text item sitting right after the base, with ~no horizontal gap
// but a couple points of vertical offset - not as one string. Reconstruct
// that here, before the main parsing loop sees the items: a plain digit run
// becomes a Unicode superscript/subscript character (no markup needed); a
// run containing letters/operators (an actual exponent expression) can't be
// represented in plain text, so it's wrapped as inline LaTeX instead
// (`base^{expr}` / `base_{expr}`, in `$...$`) - buildFinal.js detects the
// `$...$` and sets the `latex` flag on that block automatically.
const SUPERSCRIPT_UNICODE = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "+": "⁺", "-": "⁻" };
const SUBSCRIPT_UNICODE = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉", "+": "₊", "-": "₋" };
const SCRIPT_MAX_GAP_X = 3;
const SCRIPT_MIN_GAP_X = -2;
const SCRIPT_MIN_DY = 1;
const SCRIPT_MAX_DY = 6;

function mergeScriptRuns(items) {
  const merged = [];
  for (const cur of items) {
    const curTrim = cur.str.trim();
    const prev = merged[merged.length - 1];
    if (curTrim && !/\s/.test(curTrim) && prev && prev.str.trim()) {
      const prevEndX = prev.transform[4] + (prev.width || 0);
      const gapX = cur.transform[4] - prevEndX;
      const dy = cur.transform[5] - prev.transform[5];
      if (
        gapX >= SCRIPT_MIN_GAP_X &&
        gapX <= SCRIPT_MAX_GAP_X &&
        Math.abs(dy) >= SCRIPT_MIN_DY &&
        Math.abs(dy) <= SCRIPT_MAX_DY
      ) {
        const isSuperscript = dy > 0;
        if (/^[0-9+-]+$/.test(curTrim)) {
          const map = isSuperscript ? SUPERSCRIPT_UNICODE : SUBSCRIPT_UNICODE;
          prev.str += curTrim
            .split("")
            .map((ch) => map[ch] || ch)
            .join("");
          prev.width = (prev.width || 0) + (cur.width || 0);
          continue;
        }
        // Complex (letters/operators) exponent - wrap as LaTeX instead of
        // trying to guess a Unicode rendering. Skip if the base was already
        // LaTeX-wrapped by an earlier merge (avoids nesting `$...$` if a
        // multi-piece exponent ever splits further than one extra item).
        if (!prev.str.trimEnd().endsWith("$")) {
          const baseMatch = prev.str.match(/([A-Za-z0-9)\]]+)\s*$/);
          const base = baseMatch ? baseMatch[1] : "";
          const lead = base ? prev.str.slice(0, prev.str.length - base.length) : prev.str;
          prev.str = `${lead}$${base}${isSuperscript ? "^" : "_"}{${curTrim}}$`;
          prev.width = (prev.width || 0) + (cur.width || 0);
          continue;
        }
      }
    }
    merged.push({ str: cur.str, transform: cur.transform, width: cur.width });
  }
  return merged;
}

function classifyIconColor(imageData, canvasWidth, canvasHeight, pxX, pxY) {
  let best = null;
  for (let dx = -ICON_SEARCH_RADIUS_PX; dx <= ICON_SEARCH_RADIUS_PX; dx++) {
    for (let dy = -ICON_SEARCH_RADIUS_PX; dy <= ICON_SEARCH_RADIUS_PX; dy++) {
      const x = Math.round(pxX + dx);
      const y = Math.round(pxY + dy);
      if (x < 0 || y < 0 || x >= canvasWidth || y >= canvasHeight) continue;
      const idx = (y * canvasWidth + x) * 4;
      const r = imageData.data[idx];
      const g = imageData.data[idx + 1];
      const b = imageData.data[idx + 2];
      const saturation = Math.max(r, g, b) - Math.min(r, g, b);
      if (!best || saturation > best.saturation) best = { r, g, b, saturation };
    }
  }
  if (!best || best.saturation < MIN_SATURATION) return "neutral";
  if (best.g > best.r && best.g > best.b) return "correct";
  if (best.r > best.g && best.r > best.b) return "incorrect";
  return "neutral";
}

function parseMarkingScheme(preambleText) {
  const correctMatch = preambleText.match(/Correct Answer will carry\s+([\d.]+)\s+mark/i);
  const incorrectMatch = preambleText.match(
    /Incorrect Answer will carry\s+([\d./]+)\s+Negative mark/i,
  );
  const parseFraction = (s) => {
    if (!s) return null;
    if (s.includes("/")) {
      const [num, den] = s.split("/").map(Number);
      return Math.round(-(num / den) * 100) / 100;
    }
    return -Number(s);
  };
  return {
    correct: correctMatch ? Number(correctMatch[1]) : null,
    incorrect: incorrectMatch ? parseFraction(incorrectMatch[1]) : null,
    unattempted: 0,
  };
}

function parseDurationMinutes(preambleText) {
  const m = preambleText.match(/(\d{1,2}:\d{2}\s*(?:AM|PM))\s*-\s*(\d{1,2}:\d{2}\s*(?:AM|PM))/i);
  if (!m) return null;
  const toMinutes = (t) => {
    const parts = t.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
    let hour = Number(parts[1]) % 12;
    if (parts[3].toUpperCase() === "PM") hour += 12;
    return hour * 60 + Number(parts[2]);
  };
  return toMinutes(m[2]) - toMinutes(m[1]);
}

/**
 * Parses one testbook "Previous Year Paper" review PDF into structured
 * questions, detecting each question's correct option via pixel-color
 * sampling of the rendered page (no OCR/AI involved: the tick/cross icons
 * are rendered as plain colored graphics at a fixed position per the
 * template, see constants above).
 */
async function extractPdf(pdfPath, { detectAnswers = true } = {}) {
  const pdfjsLib = await import("pdfjs-dist/legacy/build/pdf.mjs");
  const data = new Uint8Array(fs.readFileSync(pdfPath));
  const doc = await pdfjsLib.getDocument({ data, useSystemFonts: true }).promise;

  const questions = [];
  let currentQuestion = null;
  let currentSection = null;
  const preambleLines = [];
  let sawFirstQuestion = false;

  function newQuestion() {
    return {
      section: currentSection,
      phase: "question", // 'question' -> 'options' -> 'meta'
      questionLines: [],
      options: [],
      questionId: null,
      optionIds: [],
      questionType: "mcq",
    };
  }

  function finalizeCurrentQuestion() {
    if (!currentQuestion) return;
    currentQuestion.question = currentQuestion.questionLines.join(" ").trim();
    delete currentQuestion.questionLines;
    delete currentQuestion.phase;
    currentQuestion.options.forEach((opt) => {
      opt.en = opt.textLines.join(" ").trim();
      delete opt.textLines;
    });
    questions.push(currentQuestion);
    currentQuestion = null;
  }

  for (let pageNum = 1; pageNum <= doc.numPages; pageNum++) {
    const page = await doc.getPage(pageNum);
    const viewport = page.getViewport({ scale: 1 });
    const pageHeightPt = viewport.height;
    const content = await page.getTextContent();
    content.items = mergeScriptRuns(content.items);

    const hasQuestionOnPage = content.items.some((it) => /^Q\.\d/.test(it.str.trim()));
    const hasOpenOptions = currentQuestion && currentQuestion.phase === "options";

    let imageData = null;
    let canvasWidth = 0;
    let canvasHeight = 0;
    if (detectAnswers && (hasQuestionOnPage || hasOpenOptions)) {
      const canvas = createCanvas(
        Math.ceil(viewport.width * RENDER_SCALE),
        Math.ceil(pageHeightPt * RENDER_SCALE),
      );
      const ctx = canvas.getContext("2d");
      await page.render({ canvasContext: ctx, viewport: page.getViewport({ scale: RENDER_SCALE }) })
        .promise;
      imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      canvasWidth = canvas.width;
      canvasHeight = canvas.height;
    }

    let pendingLabel = null;

    for (let i = 0; i < content.items.length; i++) {
      const str = content.items[i].str.trim();
      if (isBlank(str)) continue;

      if (!sawFirstQuestion && !currentSection) {
        if (/^Q\.\d/.test(str)) sawFirstQuestion = true;
        else if (!/^Section\s*:/i.test(str)) preambleLines.push(str);
      }

      if (/^Q\.\d+$/.test(str)) {
        finalizeCurrentQuestion();
        currentQuestion = newQuestion();
        pendingLabel = null;
        // Testbook sometimes splits a multi-digit question number across
        // adjacent text items (e.g. "Q.1" then "5" for question 15) - a
        // blank/space item always separates this label from the real question
        // text, so skip any pure-digit items immediately following the label
        // before they leak into the next question's text.
        while (i + 1 < content.items.length && /^\d+$/.test(content.items[i + 1].str.trim())) {
          i++;
        }
        continue;
      }

      const labelMatch = str.match(/^(.+?)\s*:$/);
      if (labelMatch && (labelMatch[1].trim().toLowerCase() === "section" || META_LABELS.has(labelMatch[1].trim().toLowerCase()))) {
        pendingLabel = labelMatch[1].trim().toLowerCase();
        if (currentQuestion && pendingLabel !== "section") currentQuestion.phase = "meta";
        continue;
      }

      if (pendingLabel) {
        const value = str;
        if (pendingLabel === "section") {
          currentSection = value;
          if (currentQuestion) currentQuestion.section = currentSection;
        } else if (currentQuestion) {
          if (pendingLabel === "question type") currentQuestion.questionType = value.toLowerCase();
          else if (pendingLabel === "question id") currentQuestion.questionId = value;
          else if (/^option \d id$/.test(pendingLabel)) currentQuestion.optionIds.push(value);
          // "status" / "chosen option" intentionally ignored: correctness
          // comes from the rendered tick/cross icon, not the candidate's pick.
        }
        pendingLabel = null;
        continue;
      }

      if (!currentQuestion) continue;

      if (currentQuestion.phase === "meta") continue; // stray text inside meta box, ignore

      if (str === "Ans") {
        currentQuestion.phase = "options";
        continue;
      }

      if (currentQuestion.phase === "question") {
        currentQuestion.questionLines.push(str);
        continue;
      }

      // phase === "options"
      const optMatch = str.match(/^([A-D])\.\s*(.*)$/);
      if (optMatch && currentQuestion.options.length < 4) {
        const [, letter, rest] = optMatch;
        let color = "neutral";
        if (imageData) {
          const [, , , , e, f] = content.items[i].transform;
          const pxX = (e - ICON_X_OFFSET_PT) * RENDER_SCALE;
          const pxY = (pageHeightPt - (f + ICON_Y_OFFSET_PT)) * RENDER_SCALE;
          color = classifyIconColor(imageData, canvasWidth, canvasHeight, pxX, pxY);
        }
        currentQuestion.options.push({ letter, textLines: [rest], color });
        continue;
      }
      // Wrapped continuation line of the most recently started option.
      if (currentQuestion.options.length > 0) {
        currentQuestion.options[currentQuestion.options.length - 1].textLines.push(str);
      }
    }
  }
  finalizeCurrentQuestion();

  questions.forEach((q) => {
    q.subjectRaw = q.section;
    q.subjectId = subjectCodeFor(q.section);
    const greens = q.options.filter((o) => o.color === "correct");
    q.correctOptionId = greens.length === 1 ? q.optionIds[q.options.indexOf(greens[0])] : null;
    q.correctLetter = greens.length === 1 ? greens[0].letter : null;
    q.ambiguousAnswerDetection = detectAnswers ? greens.length !== 1 : null;
    // Some question stems/options (typically equations with exponents,
    // fractions, roots) are rendered as embedded images rather than
    // extractable text in testbook's PDFs - flag rather than ship blank.
    q.questionTextMissing = !q.question;
    q.optionTextMissing = q.options.some((o) => !o.en);
  });

  const preambleText = preambleLines.join(" ");
  // The cover page reads: "Previous Year" / "Paper" / "<date>, Shift N" /
  // "<Exam Short Name lines>" (e.g. "RRB" / "Group D") before the
  // registration-form boilerplate begins - pull the two lines right after
  // the date/shift line (line-wrapping within these labels varies by PDF).
  // The shift number is sometimes split into its own trailing item (e.g.
  // "Dec, 2025 Shift" then "2", same quirk as the Q.N label splitting above),
  // so find the "Shift" line by text alone and skip any pure-digit
  // continuation item(s) before reading the exam short name that follows.
  const shiftLineIdx = preambleLines.findIndex((l) => /Shift/i.test(l));
  let examShortNameIdx = shiftLineIdx >= 0 ? shiftLineIdx + 1 : -1;
  while (examShortNameIdx >= 0 && /^\d+$/.test(preambleLines[examShortNameIdx] || "")) {
    examShortNameIdx++;
  }
  const examShortName =
    examShortNameIdx >= 0
      ? preambleLines.slice(examShortNameIdx, examShortNameIdx + 2).join(" ").trim()
      : null;

  const examMeta = {
    paperName: /Previous\s+Year\s+Paper/i.test(preambleText) ? "Previous Year Paper" : null,
    examShortName: examShortName || null,
    shift: (preambleText.match(/Shift\s*(\d+)/i) || [])[0] || null,
    testDate: (preambleText.match(/Test Date\s+(\d{2}\/\d{2}\/\d{4})/) || [])[1] || null,
    testTime:
      (preambleText.match(/Test Time\s+(\d{1,2}:\d{2}\s*[AP]M\s*-\s*\d{1,2}:\d{2}\s*[AP]M)/) || [])[1] ||
      null,
    durationMinutes: parseDurationMinutes(preambleText),
    markingScheme: parseMarkingScheme(preambleText),
  };

  return { examMeta, questions };
}

module.exports = { extractPdf };
