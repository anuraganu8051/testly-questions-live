// const SCRIPT_URL =
//   "https://script.google.com/macros/s/AKfycbwrcPo7XetWf_RC7hXKuZrnrln2yuZ0RJF0gyYptJ8sofbIFsuvDxtH8aRAMnEq2ICL/exec"; // Put your URL here

const fs = require("fs");

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwrcPo7XetWf_RC7hXKuZrnrln2yuZ0RJF0gyYptJ8sofbIFsuvDxtH8aRAMnEq2ICL/exec";

const myQuestions = [
  {
    q_number: 41,
    q_order: 41,
    id: "rrb_ntpc_ug_01_09_2025_shift_1_set_1_en_q41",
    question_type: "mcq",
    subject_id: "mathematics",
    question: "Evaluate: (-9) - (-60) ÷ (-10) + (-2) × 7",
    options: ["-32", "-31", "-28", "-29"],
    correct_answer: "D",
    difficulty: "easy",
    tags: ["Mathematics", "Simplification"],
    solution: "-9 - (-60 ÷ -10) + (-14) = -9 - 6 - 14 = -29.",
  },
  {
    q_number: 42,
    q_order: 42,
    id: "rrb_ntpc_ug_01_09_2025_shift_1_set_1_en_q42",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "The value of $\\frac{5}{2} + \\left( \\frac{1}{1 + \\frac{3}{8}} \\right) - \\frac{5}{3}$ is",
    options: [
      "$\\frac{106}{59}$",
      "$\\frac{103}{66}$",
      "$\\frac{95}{69}$",
      "$\\frac{113}{72}$",
    ],
    correct_answer: "B",
    difficulty: "moderate",
    tags: ["Mathematics", "Fractions"],
    solution: "5/2 + 8/11 - 5/3 = (165 + 48 - 110) / 66 = 103/66.",
  },
  {
    q_number: 43,
    q_order: 43,
    id: "rrb_ntpc_ug_01_09_2025_shift_1_set_1_en_q43",
    question_type: "mcq",
    subject_id: "mathematics",
    question: "Which of the following numbers divides 54, 10, 96, 943?",
    options: ["103", "97", "87", "107"],
    correct_answer: "B",
    difficulty: "hard",
    tags: ["Mathematics", "Number System"],
    solution:
      "By testing divisibility or direct division, 54,10,96,943 is perfectly divisible by 97.",
  },
  {
    q_number: 44,
    q_order: 44,
    id: "rrb_ntpc_ug_01_09_2025_shift_1_set_1_en_q44",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "If $\\cot^2 \\theta = \\frac{1}{(1-a^2)}$, $|a|<1$, and $\\theta$ is an acute angle, then find the value of $(\\sec \\theta + \\cosec \\theta \\tan^3 \\theta)$.",
    options: [
      "$(2-a^2)^{\\frac{3}{2}}$",
      "$(4-a^2)$",
      "$(a^2-8)$",
      "$(2-a^{\\frac{3}{2}})$",
    ],
    correct_answer: "A",
    difficulty: "hard",
    tags: ["Mathematics", "Trigonometry"],
    solution:
      "sec θ + cosec θ tan³ θ = sec θ (1 + tan² θ) = sec³ θ. Since tan² θ = 1 - a², sec² θ = 2 - a². Thus, sec³ θ = (2 - a²)^(3/2).",
  },
  {
    q_number: 45,
    q_order: 45,
    id: "rrb_ntpc_ug_01_09_2025_shift_1_set_1_en_q45",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "A product is marked at ₹7,500. Two successive discounts of 8% and 5% are offered. What is the final selling price?",
    options: ["₹5,655", "₹6,555", "₹5,125", "₹4,525"],
    correct_answer: "B",
    difficulty: "moderate",
    tags: ["Mathematics", "Profit and Loss"],
    solution:
      "Final Price = 7500 × (1 - 0.08) × (1 - 0.05) = 7500 × 0.92 × 0.95 = ₹6,555.",
  },
  {
    q_number: 46,
    q_order: 46,
    id: "rrb_ntpc_ug_01_09_2025_shift_1_set_1_en_q46",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "Simplify: $3\\left(\\left(\\frac{4}{3}\\right)x^2 - 24x + 18\\right) - 4(x^2 + 7x - 18)$",
    options: ["$100x + 126$", "$-100x + 126$", "$-100x - 126$", "$100x - 126$"],
    correct_answer: "B",
    difficulty: "moderate",
    tags: ["Mathematics", "Algebra"],
    solution: "4x² - 72x + 54 - 4x² - 28x + 72 = -100x + 126.",
  },
  {
    q_number: 47,
    q_order: 47,
    id: "rrb_ntpc_ug_01_09_2025_shift_1_set_1_en_q47",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "The selling price of 50 books is equal to the cost price of 16 books. Find the loss or gain percentage.",
    options: [
      "$\\frac{100}{34}\\%$ gain",
      "$68\\%$ gain",
      "$68\\%$ loss",
      "$\\frac{100}{34}\\%$ loss",
    ],
    correct_answer: "C",
    difficulty: "moderate",
    tags: ["Mathematics", "Profit and Loss"],
    solution:
      "SP × 50 = CP × 16 => SP/CP = 16/50 = 8/25. Loss % = (17/25) × 100 = 68% loss.",
  },
  {
    q_number: 48,
    q_order: 48,
    id: "rrb_ntpc_ug_01_09_2025_shift_1_set_1_en_q48",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "In △ABC, BD ⟂ AC at D and ∠DBC = 29°. E is a point on BC such that ∠CAE = 25°. What is the measure of ∠AEB?",
    options: ["100°", "86°", "93°", "90°"],
    correct_answer: "B",
    difficulty: "hard",
    tags: ["Mathematics", "Geometry"],
    solution:
      "In right △BDC, ∠C = 90° - 29° = 61°. In △ACE, ∠AEC = 180° - (25° + 61°) = 94°. Therefore, ∠AEB = 180° - 94° = 86°.",
  },
  {
    q_number: 49,
    q_order: 49,
    id: "rrb_ntpc_ug_01_09_2025_shift_1_set_1_en_q49",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "An open metallic box is 60 cm long, 40 cm wide and 23 cm high. Its thickness is 3 cm. If 1 cm3  of metal used in the box weighs 0.5 grams, find the weight (in kg) of the box.",
    options: ["8.46", "9.24", "10.82", "10.42"],
    correct_answer: "B",
    difficulty: "moderate",
    tags: ["Mathematics", "Mensuration"],
    solution:
      "Outer volume = 60×40×23 = 55200 cm³. Inner volume = 54×34×20 = 36720 cm³ (open top). Metal volume = 18480 cm³. Weight = 18480 × 0.5g = 9240g = 9.24 kg.",
  },
  {
    q_number: 50,
    q_order: 50,
    id: "rrb_ntpc_ug_01_09_2025_shift_1_set_1_en_q50",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "M and N start a business. M invests ₹39,000 more than N for 4 months and N invests for 7 months. M's share is ₹508 more than that of N, out of a total profit of ₹4,064. Find the capital contributed by M.",
    options: ["₹70,322", "₹70,391", "₹70,243", "₹70,200"],
    correct_answer: "D",
    difficulty: "hard",
    tags: ["Mathematics", "Partnership"],
    solution:
      "Profit ratio M:N = 2286:1778 = 9:7. (x + 39000)×4 / 7x = 9/7. Solving gives x = 31200. M's capital = 31200 + 39000 = ₹70,200.",
  },
];

// NEW: A simple function to pause Node.js
const delay = (ms) => new Promise((res) => setTimeout(res, ms));

async function translateInChunks() {
  // NEW: Lowered from 100 to 10 to be safe with rate limits
  const CHUNK_SIZE = 10;
  let finalHindiData = [];

  console.log(`🚀 Starting translation for ${myQuestions.length} questions...`);

  for (let i = 0; i < myQuestions.length; i += CHUNK_SIZE) {
    const chunk = myQuestions.slice(i, i + CHUNK_SIZE);
    console.log(
      `⏳ Translating chunk ${Math.floor(i / CHUNK_SIZE) + 1} of ${Math.ceil(myQuestions.length / CHUNK_SIZE)}...`,
    );

    let batchTexts = [];
    chunk.forEach((q) => {
      batchTexts.push(q.question);
      batchTexts.push(...q.options);
      batchTexts.push(q.solution || "");
    });

    try {
      const response = await fetch(SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify({ texts: batchTexts, target: "hi" }),
      });

      const result = await response.json();

      if (result.error) {
        console.error("❌ Google Script Error:", result.error);
        continue;
      }

      const translatedTexts = result.translations;
      let pointer = 0;

      const translatedChunk = chunk.map((item) => {
        const translatedQuestion = translatedTexts[pointer++];
        const translatedOptions = [
          translatedTexts[pointer++],
          translatedTexts[pointer++],
          translatedTexts[pointer++],
          translatedTexts[pointer++],
        ];
        const translatedSolution = translatedTexts[pointer++];

        return {
          ...item,
          question: translatedQuestion,
          options: translatedOptions,
          solution: translatedSolution,
        };
      });

      finalHindiData.push(...translatedChunk);

      // NEW: Wait 2 seconds before sending the next batch
      console.log("💤 Taking a 2-second breather...");
      await delay(2000);
    } catch (error) {
      console.error("❌ Network Error on this chunk:", error);
    }
  }

  console.log("✅ Translation complete!");
  saveJSONFile(finalHindiData, "translated_questions_hindi.json");
}

function saveJSONFile(data, filename) {
  try {
    const jsonString = JSON.stringify(data, null, 4);
    fs.writeFileSync(filename, jsonString, "utf-8");
    console.log(`💾 Success! File saved to your computer as: ${filename}`);
  } catch (err) {
    console.error("❌ Error saving file:", err);
  }
}

translateInChunks();
