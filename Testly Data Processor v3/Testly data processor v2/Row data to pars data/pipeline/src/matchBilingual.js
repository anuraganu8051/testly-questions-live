// Merges the structured output of extractPdf() for the English and Hindi
// exports of the *same* exam into one bilingual question list, matched by
// each question's/option's stable `Question ID` / `Option N ID` - not by
// position, since testbook shuffles question and option order per language
// export. English's own ordering is treated as canonical (its letters A-D
// become the merged record's letters); the Hindi text is looked up by
// whichever Option ID matches, wherever it happens to sit in the Hindi PDF.
//
// This is why no translation step is needed: the Hindi text comes straight
// from testbook's own official Hindi paper, matched by ID.

function matchBilingual(enResult, hiResult) {
  const hiById = new Map(hiResult.questions.map((q) => [q.questionId, q]));

  const matched = [];
  const warnings = [];

  enResult.questions.forEach((enQ, index) => {
    const hiQ = hiById.get(enQ.questionId);
    if (!hiQ) {
      warnings.push({ type: "missing_in_hindi", questionId: enQ.questionId, question: enQ.question });
      return;
    }

    const hiOptionByOptionId = new Map(hiQ.options.map((o, i) => [hiQ.optionIds[i], o]));

    let correctOptionId = enQ.correctOptionId;
    let correctLetter = enQ.correctLetter;
    if (!correctOptionId && hiQ.correctOptionId) {
      // English detection was ambiguous; fall back to the Hindi PDF's own
      // (independently detected) correct answer, mapped back to English's ID.
      correctOptionId = hiQ.correctOptionId;
    }
    if (
      enQ.correctOptionId &&
      hiQ.correctOptionId &&
      enQ.correctOptionId !== hiQ.correctOptionId
    ) {
      warnings.push({
        type: "answer_detection_conflict",
        questionId: enQ.questionId,
        enCorrectOptionId: enQ.correctOptionId,
        hiCorrectOptionId: hiQ.correctOptionId,
      });
    }

    const options = enQ.options.map((enOpt, i) => {
      const optionId = enQ.optionIds[i];
      const hiOpt = hiOptionByOptionId.get(optionId);
      if (!hiOpt) {
        warnings.push({
          type: "missing_option_in_hindi",
          questionId: enQ.questionId,
          optionId,
          letter: enOpt.letter,
        });
      }
      return {
        key: enOpt.letter,
        optionId,
        en: enOpt.en,
        hi: hiOpt ? hiOpt.en : "",
      };
    });

    if (!correctLetter && correctOptionId) {
      const idx = enQ.optionIds.indexOf(correctOptionId);
      correctLetter = idx >= 0 ? enQ.options[idx].letter : null;
    }
    if (!correctLetter) {
      warnings.push({ type: "no_correct_answer_detected", questionId: enQ.questionId });
    }

    matched.push({
      q_number: index + 1,
      q_order: index + 1,
      question_id: enQ.questionId,
      question_type: enQ.questionType,
      subject_id: enQ.subjectId,
      subject_raw: enQ.subjectRaw,
      question_en: enQ.question,
      question_hi: hiQ.question,
      options,
      correct_answer: correctLetter,
    });
  });

  return { questions: matched, warnings };
}

module.exports = { matchBilingual };
