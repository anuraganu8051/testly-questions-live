// Adds difficulty / tags / solution to each already-extracted (English)
// question, using the same free-tier Gemini call pattern already in use at
// testly-data-processor/index.js - just extended to ask for difficulty and
// tags in the same call instead of a separate manual pass, and reading/
// writing files instead of requiring hand-paste into a chat.
require("dotenv").config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function buildPrompt(question) {
  const optionLines = question.options.map((o) => `${o.letter}. ${o.en}`).join("\n");
  return `You are tagging a previous-year competitive exam question for a question bank.
Question: ${question.question}
Options:
${optionLines}
Correct Answer: ${question.correctLetter}

Return ONLY a JSON object (no markdown fences, no commentary) with exactly these keys:
{
  "difficulty": "easy" | "moderate" | "hard",
  "tags": [3 to 5 short topic tags, most specific first],
  "solution": "A detailed explanation, maximum 8 sentences, ending with 'Therefore, the correct option is ${question.correctLetter}.'"
}`;
}

function parseJsonResponse(text) {
  const cleaned = text.replace(/^```(json)?/i, "").replace(/```$/, "").trim();
  return JSON.parse(cleaned);
}

async function generateSolutionFor(question) {
  const prompt = buildPrompt(question);
  try {
    const result = await model.generateContent(prompt);
    const parsed = parseJsonResponse(result.response.text());
    return {
      difficulty: parsed.difficulty || "moderate",
      tags: Array.isArray(parsed.tags) ? parsed.tags : [],
      solution: parsed.solution || "",
    };
  } catch (error) {
    console.error(`  ! Gemini failed for ${question.questionId}:`, error.message);
    return { difficulty: null, tags: [], solution: "" };
  }
}

/**
 * @param {Array} questions - extractPdf() questions (English), each needs
 *   .question, .options[].en, .options[].letter, .correctLetter, .questionId
 * @param {object} [opts]
 * @param {number} [opts.delayMs] - pause between calls to respect free-tier RPM
 */
async function generateSolutions(questions, { delayMs = 4500 } = {}) {
  const out = [];
  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    console.log(`  Generating solution ${i + 1}/${questions.length} (${q.questionId})...`);
    const generated = await generateSolutionFor(q);
    out.push({ ...q, ...generated });
    if (i < questions.length - 1) await delay(delayMs);
  }
  return out;
}

module.exports = { generateSolutions };
