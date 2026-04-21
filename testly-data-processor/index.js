require("dotenv").config();
const fs = require("fs");
const { GoogleGenerativeAI } = require("@google/generative-ai");

// Initialize the AI model
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

// Helper function to pause execution to respect free-tier rate limits (~15 RPM)
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function generateExplanation(
  question,
  options,
  answer,
  language = "English",
) {
  let prompt = `Provide detail explanation for this question maximum of 8 sentence.
    Question: ${question}
    Options: ${options.join(", ")}
    Correct Answer: ${answer}
    Return ONLY the explanation text. Do not include any introductory text.`;

  if (language === "Hindi") {
    prompt = `Provide detail explanation IN HINDI for this question maximum of 8 sentence.
         Question: ${question}
         Options: ${options.join(", ")}
         Correct Answer: ${answer}
         Return ONLY the explanation text in Hindi. Do not include any introductory text or translation notes.`;
  }

  try {
    const result = await model.generateContent(prompt);
    return result.response.text().trim();
  } catch (error) {
    console.error("Error generating explanation:", error);
    return ""; // If it fails, return empty so it doesn't crash the whole script
  }
}

async function processFile(inputFilePath, outputFilePath) {
  console.log("Loading data...");
  const rawData = fs.readFileSync(inputFilePath, "utf-8");
  const data = JSON.parse(rawData);

  console.log(`Found ${data.length} test sets in the file.`);

  // OUTTER LOOP: Iterate through every test set in your data array
  for (let setIndex = 0; setIndex < data.length; setIndex++) {
    const testSet = data[setIndex];
    console.log(
      `\n--- Processing Test Set ${setIndex + 1} of ${data.length}: ${testSet.test_name} ---`,
    );

    const englishQuestions = testSet.question || [];
    const hindiQuestions = testSet.hindi_question || [];

    // INNER LOOP 1: Process English Questions for the current test set
    for (let i = 0; i < englishQuestions.length; i++) {
      if (
        !englishQuestions[i].explanation ||
        englishQuestions[i].explanation.trim() === ""
      ) {
        console.log(
          `Generating English explanation for: ${englishQuestions[i].question_id}...`,
        );
        englishQuestions[i].explanation = await generateExplanation(
          englishQuestions[i].question,
          englishQuestions[i].options,
          englishQuestions[i].answer,
          "English",
        );
        await delay(4500); // Wait 4.5 seconds
      } else {
        console.log(
          `Skipping ${englishQuestions[i].question_id} (Explanation already exists)`,
        );
      }
    }

    // INNER LOOP 2: Process Hindi Questions for the current test set
    for (let i = 0; i < hindiQuestions.length; i++) {
      if (
        !hindiQuestions[i].explanation ||
        hindiQuestions[i].explanation.trim() === ""
      ) {
        console.log(
          `Generating Hindi explanation for: ${hindiQuestions[i].question_id}...`,
        );
        hindiQuestions[i].explanation = await generateExplanation(
          hindiQuestions[i].question,
          hindiQuestions[i].options,
          hindiQuestions[i].answer,
          "Hindi",
        );
        await delay(4500); // Wait 4.5 seconds
      } else {
        console.log(
          `Skipping ${hindiQuestions[i].question_id} (Explanation already exists)`,
        );
      }
    }

    // Save incrementally after each complete test set finishes
    // This ensures if the script crashes on set 5, sets 1-4 are already saved!
    fs.writeFileSync(outputFilePath, JSON.stringify(data, null, 2));
    console.log(`Saved progress up to Test Set ${setIndex + 1}.`);
  }

  console.log(
    `\nSuccess! All test sets processed and completely saved to ${outputFilePath}`,
  );
}

// Run the script
processFile("./input.json", "./output_with_explanations.json");
