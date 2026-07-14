let allTests = [];
let topicMap = {};

async function init() {
  const res = await fetch("data.json");
  allTests = await res.json();

  // If your data.json isn't an array but a single object, wrap it:
  if (!Array.isArray(allTests)) {
    allTests = [allTests];
  }

  buildTopicMap();
  populateTopicDropdown();

  if (Object.keys(topicMap).length > 0) {
    renderQuestions(Object.keys(topicMap)[0]);
  }

  // Attach event listeners for new buttons
  document
    .getElementById("mergeBtn")
    .addEventListener("click", mergeExplanations);
  document.getElementById("copyBtn").addEventListener("click", copyUpdatedJSON);
}

function buildTopicMap() {
  topicMap = {}; // Reset map
  allTests.forEach((test) => {
    const topicName = test.topics[0];
    topicMap[topicName] = test;
  });
}

function populateTopicDropdown() {
  const dropdown = document.getElementById("topicDropdown");
  dropdown.innerHTML = ""; // Clear existing

  Object.keys(topicMap).forEach((topic) => {
    const option = document.createElement("option");
    option.value = topic;
    option.textContent = topic;
    dropdown.appendChild(option);
  });

  dropdown.addEventListener("change", (e) => {
    renderQuestions(e.target.value);
  });
}

function renderQuestions(topic) {
  const quiz = document.getElementById("quiz");
  quiz.innerHTML = "";

  const test = topicMap[topic];
  if (!test) return;

  document.getElementById("testName").innerText = test.test_name;

  const englishQuestions = test.question;
  const hindiQuestions = test.hindi_question;

  document.getElementById("hindiTopic").innerText = `${test.hindi_topics[0]}`;

  document.getElementById("questionCount").innerText =
    `${englishQuestions.length} Questions`;

  englishQuestions.forEach((engQ, index) => {
    const hinQ = hindiQuestions[index];

    const card = document.createElement("div");
    card.className = "question-card";

    card.innerHTML = `
      <div class="question-grid">
        <div class="question-column">
          <div class="question">
            Q${index + 1}. ${engQ.question}
          </div>

          ${engQ.options
            .map(
              (opt, optIndex) => `
              <div class="option">${optIndex + 1}). ${opt}</div>
            `,
            )
            .join("")}

          <div class="answer">
            Answer: ${engQ.answer}
          </div>
          ${
            engQ.explanation
              ? `
          <div class="explanation">
            Explanation: ${engQ.explanation}
          </div>`
              : ""
          }
        </div>

        <div class="question-column hindi">
          <div class="question">
            प्रश्न ${index + 1}. ${hinQ.question}
          </div>

          ${hinQ.options
            .map(
              (opt, optIndex) => `
              <div class="option">${optIndex + 1}). ${opt}</div>
            `,
            )
            .join("")}

          <div class="answer">
            उत्तर: ${hinQ.answer}
          </div>

          ${
            hinQ.explanation
              ? `
          <div class="explanation">
            व्याख्या: ${hinQ.explanation}
          </div>`
              : ""
          }
        </div>
      </div>
    `;

    quiz.appendChild(card);
  });
}

// --- NEW FUNCTIONS FOR EDITOR WORKFLOW ---

function mergeExplanations() {
  const inputData = document.getElementById("explanationInput").value.trim();

  if (!inputData) {
    alert("Please paste the explanation JSON first.");
    return;
  }

  try {
    const explanationsList = JSON.parse(inputData);

    // Create a lookup dictionary for fast matching by question_id
    const explanationDict = {};
    explanationsList.forEach((item) => {
      explanationDict[item.question_id] = item;
    });

    // Loop through master data and inject explanations
    allTests.forEach((test) => {
      // Inject English (Mapped to `question` array)
      test.question.forEach((q) => {
        if (explanationDict[q.question_id]) {
          q.explanation = explanationDict[q.question_id].explanation_en;
        }
      });
      // Inject Hindi (Mapped to `hindi_question` array)
      test.hindi_question.forEach((hq) => {
        if (explanationDict[hq.question_id]) {
          hq.explanation = explanationDict[hq.question_id].explanation_hi;
        }
      });
    });

    // Re-render the current view to show the new explanations
    const currentTopic = document.getElementById("topicDropdown").value;
    renderQuestions(currentTopic);

    alert("Explanations merged successfully!");
  } catch (error) {
    alert("Invalid JSON format. Please check your syntax.");
    console.error(error);
  }
}

function copyUpdatedJSON() {
  // If the original file was a single object rather than an array, extract it back out
  const outputData = allTests.length === 1 ? allTests[0] : allTests;

  const jsonString = JSON.stringify(outputData, null, 2);

  navigator.clipboard
    .writeText(jsonString)
    .then(() => {
      alert("Updated JSON copied to clipboard!");
    })
    .catch((err) => {
      console.error("Failed to copy:", err);
      alert("Failed to copy. Check console for details.");
    });
}

init();
