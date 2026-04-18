let allTests = [];
let topicMap = {};

async function init() {
  const res = await fetch("data.json");
  allTests = await res.json();

  buildTopicMap();
  populateTopicDropdown();

  renderQuestions(Object.keys(topicMap)[0]);
}

function buildTopicMap() {
  allTests.forEach((test) => {
    const topicName = test.topics[0];
    topicMap[topicName] = test;
  });
}

function populateTopicDropdown() {
  const dropdown = document.getElementById("topicDropdown");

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
              (opt, index) => `
              <div class="option">${index + 1}). ${opt}</div>
            `,
            )
            .join("")}

          <div class="answer">
            Answer: ${engQ.answer}
          </div>
          <div class="explanation">
            Explanation: ${engQ.explanation || ""}
          </div>
        </div>

        <div class="question-column hindi">
          <div class="question">
            प्रश्न ${index + 1}. ${hinQ.question}
          </div>

          ${hinQ.options
            .map(
              (opt, index) => `
              <div class="option">${index + 1}). ${opt}</div>
            `,
            )
            .join("")}

          <div class="answer">
            उत्तर: ${hinQ.answer}
          </div>

          <div class="explanation">
            व्याख्या: ${hinQ.explanation || engQ.explanation || ""}
          </div>
        </div>

      </div>
    `;

    quiz.appendChild(card);
  });
}

init();


