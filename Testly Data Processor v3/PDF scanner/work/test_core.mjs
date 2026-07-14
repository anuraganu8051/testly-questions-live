import { PNG } from 'pngjs';
import fs from 'fs';
import { extractQuestions, matchQuestions } from '../exam-json-tool/public/js/core.js';

function loadPages(ocrFile, dir) {
  const ocr = JSON.parse(fs.readFileSync(ocrFile, 'utf8'));
  return ocr.map(p => ({
    img: PNG.sync.read(fs.readFileSync(`${dir}/${p.file}`)),
    lines: p.lines,
  }));
}

const en = extractQuestions(loadPages('ocr_en.json', 'pages_en'), { defaultSection: 'General Science' });
const hi = extractQuestions(loadPages('ocr_hi.json', 'pages_hi'), { defaultSection: 'General Science' });

console.log(`EN questions: ${en.questions.length}  (needsReview: ${en.questions.filter(q=>q.needsReview).length})`);
console.log(`HI questions: ${hi.questions.length}  (needsReview: ${hi.questions.filter(q=>q.needsReview).length})`);

const mode = process.argv[2] || 'summary';

if (mode === 'en' || mode === 'both') {
  console.log('\n===== ENGLISH =====');
  for (const q of en.questions) {
    console.log(`\nQ${q.srcNo} [${q.section}] correct=${q.correct}${q.needsReview?' ⚠REVIEW':''}`);
    console.log('  '+q.question.slice(0,90));
    for (const L of ['A','B','C','D']) console.log(`   ${L===q.correct?'*':' '}${L}. ${q.options[L].slice(0,70)}`);
  }
}
if (mode === 'hi' || mode === 'both') {
  console.log('\n===== HINDI =====');
  for (const q of hi.questions) {
    console.log(`\nQ${q.srcNo} [${q.section}] correct=${q.correct}${q.needsReview?' ⚠REVIEW':''}`);
    console.log('  '+q.question.slice(0,90));
    for (const L of ['A','B','C','D']) console.log(`   ${L===q.correct?'*':' '}${L}. ${q.options[L].slice(0,70)}`);
  }
}

if (mode === 'match' || mode === 'summary') {
  const pairs = matchQuestions(en.questions, hi.questions);
  const low = pairs.filter(p => p.lowConfidence).length;
  console.log(`\nMATCH pairs: ${pairs.length}  lowConfidence: ${low}`);
  for (const p of pairs.slice(0, 60)) {
    const e = p.en!=null ? en.questions[p.en] : null;
    const h = p.hi!=null ? hi.questions[p.hi] : null;
    console.log(`EN#${e?e.srcNo:'--'} <-> HI#${h?h.srcNo:'--'}  score=${p.score}${p.lowConfidence?' ⚠':''}`);
    if (e) console.log(`   EN: ${e.question.slice(0,70)} [${e.correct}:${e.correct?e.options[e.correct].slice(0,30):''}]`);
    if (h) console.log(`   HI: ${h.question.slice(0,60)} [${h.correct}:${h.correct?h.options[h.correct].slice(0,30):''}]`);
  }
}
