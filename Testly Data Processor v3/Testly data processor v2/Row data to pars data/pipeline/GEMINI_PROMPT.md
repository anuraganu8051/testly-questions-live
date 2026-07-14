# Prompt for generating the solutions file

Attach the English PDF and paste this prompt (in AI Studio / Gemini chat, wherever you already do
this). Save the response as a `.json` file and pass it to the pipeline as `--solutions <file>`.

If Gemini truncates the response on a long paper (100 questions), split by section instead of
running it once for the whole PDF - add a line like "Only do the General Science section, which
starts at overall question 61" at the top, and run it again per section. `q_number` always counts
from the very first question in the whole PDF, even when you only ask about one section - so
combining the arrays from multiple runs into one file still lines up correctly.

---

```
This PDF is a "Previous Year Paper" answer-key review, with one correct option marked per
question (green tick / red cross icons). For every question in this PDF, output:

- q_number: the question's position in the PDF - 1 for the first question, 2 for the second,
  and so on. Do NOT use testbook's internal "Question ID" field printed under the question -
  some PDFs don't show one, so just count questions in order instead.
- difficulty: "easy", "moderate", or "hard".
- tags: 3 to 5 short topic tags, most specific concept first (e.g. ["Electrolytic Refining",
  "Electrochemistry", "Anode", "Metallurgy"], not just the broad subject name).
- solution: a precise explanation, 2-4 sentences maximum. State the relevant fact/rule/formula,
  apply it directly to this question, and end with the exact sentence
  "Therefore, the correct option is <letter>." using whichever option the PDF marks as correct.
  Do not restate the question. Do not add an intro sentence like "Sure, here's the solution".
  Wrap any math expression (fractions, exponents, equations - anything beyond a plain word or
  number) in LaTeX between single dollar signs, e.g. "$\frac{5^{3x+4}+125^{x+1}}{125^{x+1}-5^{3x+2}}$"
  or "$5^{3x+2}$" - the pipeline detects "$...$" automatically and marks that block for the app's
  math renderer. Do not use "$...$" for plain numbers/words that don't need it.

Return ONLY a single JSON array, no markdown code fences, no commentary before or after it, in
this exact shape:

[
  {
    "q_number": 1,
    "difficulty": "easy",
    "tags": ["Electrolytic Refining", "Electrochemistry", "Anode", "Metallurgy"],
    "solution": "In electrolytic refining, the impure metal is made the anode. Oxidation at the anode dissolves the impure metal into the electrolyte as ions, while pure metal is deposited at the cathode. Therefore, the correct option is D."
  }
]

Cover every question in the PDF - do not skip any, and do not merge sections.
```
