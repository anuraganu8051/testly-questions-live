import { PNG } from 'pngjs';
import fs from 'fs';
import { extractQuestions, alignEnglishJson } from '../exam-json-tool/public/js/core.js';

function loadPages(ocrFile, dir) {
  const ocr = JSON.parse(fs.readFileSync(ocrFile, 'utf8'));
  return ocr.map(p => ({
    img: PNG.sync.read(fs.readFileSync(`${dir}/${p.file}`)),
    lines: p.lines,
  }));
}

const enScan = extractQuestions(loadPages('ocr_en.json', 'pages_en'), { defaultSection: null });
console.log(`OCR-extracted EN questions: ${enScan.questions.length}`);

const jsonQs = JSON.parse(fs.readFileSync('../exam-json-tool/sample-english.json', 'utf8'));
console.log(`JSON questions: ${jsonQs.length}`);

const result = alignEnglishJson(jsonQs, enScan.questions);
console.log(`Aligned result: ${result.questions.length}`);

const matched = result.questions.filter(q => q.page != null).length;
const withCorrect = result.questions.filter(q => q.correct).length;
const needsReview = result.questions.filter(q => q.needsReview).length;
console.log(`matched-to-scan: ${matched}  with-correct: ${withCorrect}  needsReview: ${needsReview}`);

console.log('\n--- spot checks ---');
for (const n of [3, 4, 8, 9, 19, 23]) {
  const q = result.questions.find(x => x.srcNo === n);
  if (!q) { console.log(`#${n}: NOT FOUND`); continue; }
  console.log(`\n#${n} [${q.section}] correct=${q.correct}${q.needsReview ? ' ⚠REVIEW' : ''} ${q.notes.join(';')}`);
  console.log('  ' + q.question.slice(0, 100));
  for (const L of ['A','B','C','D']) console.log(`   ${L===q.correct?'*':' '}${L}. ${q.options[L].slice(0,70)}`);
}

console.log('\n--- all needing review ---');
for (const q of result.questions.filter(q => q.needsReview)) {
  console.log(`#${q.srcNo}: ${q.notes.join(';')} | correct=${q.correct} | q="${q.question.slice(0,50)}"`);
}
