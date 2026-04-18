// import { imageMap } from "./images/imageMap";

let testData;
let subjectMap = {};

async function init() {
  const res = await fetch("data.json");
  const data = await res.json();

  testData = data[0];

  document.getElementById("testTitle").innerText = testData.title;

  buildSubjectMap();
  populateDropdown();
  languageDropdown();
  renderQuestions(testData.subjects[0]); // default subject
}

function buildSubjectMap() {
  testData.subjects.forEach((sub, index) => {
    subjectMap[sub] = testData[`question_${index}`];
  });
}

function populateDropdown() {
  const dropdown = document.getElementById("subjectDropdown");

  testData.subjects.forEach((sub) => {
    const opt = document.createElement("option");
    opt.value = sub;
    opt.textContent = sub;

    dropdown.appendChild(opt);
  });

  dropdown.addEventListener("change", (e) => {
    renderQuestions(e.target.value);
  });
}

function languageDropdown() {
  const dropdown = document.getElementById("language");

  testData.language.forEach((lang) => {
    const opt = document.createElement("option");
    opt.value = lang;
    opt.textContent = lang;

    dropdown.appendChild(opt);
  });

  dropdown.addEventListener("change", (e) => {
    renderQuestions(e.target.value);
  });
}

function attachImageDimensions() {
  document.querySelectorAll(".image-wrapper").forEach((wrapper) => {
    const img = wrapper.querySelector("img");
    const dimensionDiv = wrapper.querySelector(".dimension");

    img.onload = function () {
      const width = img.naturalWidth;
      const height = img.naturalHeight;

      dimensionDiv.textContent = `Width: ${width}px | Height: ${height}px`;
    };
  });
}

function renderContent(content) {
  if (!content) return "";

  const parts = content.split("<break_point>");

  return parts
    .map((part) => {
      const trimmed = part.trim();

      // If part is image filename
      if (trimmed.endsWith(".png")) {
        const imageKey = trimmed.replace(".png", "");

        if (imageMap[imageKey]) {
          const imgSrc = `images/${imageMap[imageKey]}`;

          return `<div class="image-wrapper" data-src="${imgSrc}">
                    <img src="${imgSrc}" alt="${imageKey}" />
                     <div class="dimension">Loading dimensions...</div>
                  </div>`;
          // return `<img src="images/${imageMap[imageKey]}" alt="${imageKey}" />`;
        }

        return `<span style="color:red">Missing image: ${imageKey}</span>`;
      }

      // Normal text
      return trimmed;
    })
    .join(""); // IMPORTANT: convert array → string
}

function renderQuestions(subject) {
  const quiz = document.getElementById("quiz");
  quiz.innerHTML = "";

  const questions = subjectMap[subject];

  document.getElementById("questionCount").innerText =
    `${questions.length} Questions`;

  questions.forEach((q, i) => {
    const card = document.createElement("div");
    card.className = "question-card";

    card.innerHTML = `
            <div class="question">
                Q${i + 1}. ${renderContent(q.question)}
            </div>

            ${q.options
              .map(
                (opt, index) => `
                    <div class="option">
              (${index + 1}). ${renderContent(opt)}
                    </div>
                `,
              )
              .join("")}

            <div class="answer">
                Answer: ${q.answer}
            </div>

            <div class="explanation">
                ${q.explanation}
            </div>
        `;

    quiz.appendChild(card);
  });

  // ⭐ Render KaTeX ONLY inside quiz (performance boost)
  renderMathInElement(quiz, {
    delimiters: [
      { left: "$", right: "$", display: false },
      { left: "$$", right: "$$", display: true },
    ],
    throwOnError: false,
  });

  attachImageDimensions();
}

init();
