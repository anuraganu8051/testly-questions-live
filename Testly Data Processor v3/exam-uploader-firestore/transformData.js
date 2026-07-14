//This script reads the original JSON data, transforms it by separating the 'solution' from each question, and saves the new structure to a new file. The original 'sections' key is replaced with 'questions', and solutions are stored in a separate array for clarity.

const fs = require("fs");
const examData = require("./data.json"); // Your original JSON file

// Transform the data
const newData = examData.map((exam) => {
  const newQuestions = [];
  const newSolutions = [];

  // Loop through existing sections (which are actually questions)
  exam.sections.forEach((item) => {
    // Extract the solution, keep the rest of the question data separate
    const { solution, ...questionData } = item;

    // Push the question data to the newQuestions array
    newQuestions.push(questionData);

    // Push separated solution to new solutions array
    if (solution) {
      newSolutions.push({
        id: item.id,
        solution: solution,
      });
    }
  });

  // Return the newly formatted object with 'questions' instead of 'sections'
  return {
    exam_info: exam.exam_info,
    questions: newQuestions,
    solutions: newSolutions,
  };
});

// Save the newly structured data
fs.writeFileSync("./restructured_data.json", JSON.stringify(newData, null, 2));
console.log(
  "✅ Data successfully restructured with 'questions' key and saved to restructured_data.json!",
);
