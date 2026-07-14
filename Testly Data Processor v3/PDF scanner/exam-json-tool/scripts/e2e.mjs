// End-to-end test: drive the real app in Chromium with the two sample PDFs.
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const EN = path.resolve(root, '..', 'RRB-Group-D-CBT-1-Paper_2-2-2026_S1.pdf');
const HI = path.resolve(root, '..', 'RRB-Group-D-CBT-1-Paper_02-02-2026_S1-Hindi.pdf');
const EN_JSON = path.resolve(root, '..', 'english question.json');
const PORT = 5199;

const srv = spawn(process.execPath, ['server.mjs'], { cwd: root, env: { ...process.env, PORT: String(PORT) }, stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 1200));

const browser = await chromium.launch();
const page = await browser.newPage();
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message));

try {
  await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'networkidle' });
  await page.setInputFiles('#file-en', EN);
  await page.setInputFiles('#file-hi', HI);
  await page.setInputFiles('#file-en-json', EN_JSON);
  console.log('files set (incl. English JSON); starting extraction (this runs full OCR, ~1-3 min)…');
  await page.click('#btn-run');
  await page.waitForSelector('#step-review:not(.hidden)', { timeout: 300000 });
  await page.waitForTimeout(500);

  const stats = await page.$eval('#stats', (e) => e.textContent.replace(/\s+/g, ' ').trim());
  const rowCount = await page.$$eval('.row', (r) => r.length);
  console.log('\n=== E2E RESULT ===');
  console.log('stats:', stats);
  console.log('rows rendered:', rowCount);

  // ---- UI feature checks ----
  console.log('\n=== UI CHECKS ===');
  const delCount = await page.$$eval('.row .del', (b) => b.length);
  console.log('delete buttons:', delCount, '(expect = rows)');

  const overflowing = await page.$$eval('.q-text', (tas) =>
    tas.filter((t) => t.offsetParent !== null && t.scrollHeight > t.clientHeight + 4).length);
  console.log('question fields with hidden overflow (want 0):', overflowing);

  await page.check('#opt-showpdf');
  await page.waitForTimeout(800);
  const crop = await page.$$eval('.pdfcrop canvas', (cs) => {
    const c = cs.find((x) => x.width > 0 && x.height > 0);
    return c ? { w: c.width, h: c.height, count: cs.length } : { count: cs.length };
  });
  const stacked = await page.evaluate(() => ({
    top: !!document.querySelector('.row .pdfcrop.crop-top'),
    bot: !!document.querySelector('.row .pdfcrop.crop-bot'),
    side: !!document.querySelector('.row .crops.side'),
  }));
  console.log('pdf crop canvases:', crop, '| stacked layout:', JSON.stringify(stacked));

  await page.fill('#pdf-zoom', '0.4').catch(() => {});
  await page.$eval('#pdf-zoom', (el) => { el.value = '0.4'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.waitForTimeout(500);
  const sideLayout = await page.evaluate(() => {
    const s = document.querySelector('.row .crops.side');
    return { side: !!s, cropsInStrip: s ? s.querySelectorAll('.pdfcrop').length : 0 };
  });
  console.log('zoomed-out layout:', JSON.stringify(sideLayout));
  // reset zoom so later selectors (.col:nth-of-type) see the normal stacked layout
  await page.$eval('#pdf-zoom', (el) => { el.value = '1'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.waitForTimeout(300);

  // drag-reorder: drag option B onto A in the first row's English column
  const drag = await page.evaluate(() => {
    const col = document.querySelector('.row .col');
    const opts = col.querySelectorAll('.opt');
    const beforeA = col.querySelector('.opt[data-letter="A"] .opt-text').value;
    const beforeB = col.querySelector('.opt[data-letter="B"] .opt-text').value;
    const dt = new DataTransfer();
    opts[1].querySelector('.drag').dispatchEvent(new DragEvent('dragstart', { bubbles: true, dataTransfer: dt }));
    opts[0].dispatchEvent(new DragEvent('dragover', { bubbles: true, cancelable: true, dataTransfer: dt }));
    opts[0].dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: dt }));
    const afterA = document.querySelector('.row .col .opt[data-letter="A"] .opt-text').value;
    return { beforeA, beforeB, afterA };
  });
  console.log('drag B->A:', JSON.stringify(drag), drag.afterA === drag.beforeB ? 'OK' : 'FAIL');

  // ---- undo delete ----
  console.log('\n=== UNDO / COPY-ARROW CHECKS ===');
  const beforeUndo = await page.$$eval('.row', (r) => r.length);
  await page.click('.row .del');
  await page.waitForTimeout(150);
  const afterDel = await page.$$eval('.row', (r) => r.length);
  const undoEnabled = await page.$eval('#btn-undo', (b) => !b.disabled);
  await page.click('#btn-undo');
  await page.waitForTimeout(150);
  const afterUndo = await page.$$eval('.row', (r) => r.length);
  console.log(`rows: ${beforeUndo} -> delete -> ${afterDel} -> undo -> ${afterUndo}`,
    (afterDel === beforeUndo - 1 && afterUndo === beforeUndo && undoEnabled) ? 'OK' : 'FAIL');

  // ---- copy-arrow: find a bilingual row and copy EN options into HI ----
  const copyResult = await page.evaluate(() => {
    const rows = [...document.querySelectorAll('.row')];
    const row = rows.find((r) => r.querySelector('.copy-arrow'));
    if (!row) return { found: false };
    const cols = row.querySelectorAll('.col');
    const enA = cols[0].querySelector('.opt[data-letter="A"] .opt-text').value;
    row.querySelector('.copy-arrow').click();
    return { found: true, enA };
  });
  await page.waitForTimeout(150);
  const hiAafter = await page.evaluate(() => {
    const rows = [...document.querySelectorAll('.row')];
    const row = rows.find((r) => r.querySelector('.copy-arrow'));
    if (!row) return null;
    const cols = row.querySelectorAll('.col');
    return cols[1].querySelector('.opt[data-letter="A"] .opt-text').value;
  });
  console.log('copy-arrow EN->HI:', JSON.stringify({ ...copyResult, hiAafter }),
    (copyResult.found && hiAafter === copyResult.enA) ? 'OK' : 'FAIL/SKIPPED');

  // ---- English-JSON source checks ----
  console.log('\n=== ENGLISH-JSON SOURCE CHECKS ===');
  const rawBtnVisible = await page.$eval('#btn-json-en-raw', (b) => !b.classList.contains('hidden'));
  console.log('raw-schema export button visible:', rawBtnVisible);

  const [rawDownload] = await Promise.all([page.waitForEvent('download'), page.click('#btn-json-en-raw')]);
  const rawExport = JSON.parse(fs.readFileSync(await rawDownload.path(), 'utf8'));
  const rawQ23 = rawExport.find((q) => q.q_number === 23);
  console.log('raw export count:', rawExport.length);
  console.log('raw export Q23 (correct_answer as text):', rawQ23 ? {
    options: rawQ23.options, correct_answer: rawQ23.correct_answer,
  } : 'NOT FOUND');

  // ---- new exam-format export ----
  console.log('\n=== EXAM-FORMAT EXPORT CHECKS ===');
  const finalJson = JSON.parse(await page.$eval('#preview', (e) => e.value));
  const examOut = finalJson[0];
  console.log('exam_info keys:', Object.keys(examOut.exam_info));
  console.log('exam_info sample:', JSON.stringify({
    cen_number: examOut.exam_info.cen_number, date: examOut.exam_info.date, test_time: examOut.exam_info.test_time,
    stage: examOut.exam_info.stage, level: examOut.exam_info.level, shift: examOut.exam_info.shift,
    exam_name: examOut.exam_info.exam_name, marking_scheme: examOut.exam_info.marking_scheme,
    languages: examOut.exam_info.languages, total_questions: examOut.exam_info.total_questions,
  }, null, 2));
  console.log('subjects:', JSON.stringify(examOut.exam_info.subjects));

  const q23section = examOut.sections.find((s) => s.q_number === 23);
  console.log('sections Q23 (letter-based correct_answer, shuffled-option case):', q23section ? {
    subject_id: q23section.subject_id,
    question: q23section.question[0].value,
    options: q23section.options.map((o) => ({ key: o.key, en: o.content[0].value.en, hi: o.content[0].value.hi })),
    correct_answer: q23section.correct_answer,
  } : 'NOT FOUND');

  const q1section = examOut.sections.find((s) => s.q_number === 1);
  console.log('sections Q1 full object:', JSON.stringify(q1section, null, 2));

  fs.writeFileSync(path.join(root, 'e2e-final-format.json'), JSON.stringify(finalJson, null, 2));
  console.log('\nconsole errors:', errors.length ? errors.slice(0, 8) : 'none');
  console.log('output written to e2e-final-format.json');
} catch (e) {
  console.error('E2E FAILED:', e.message);
  console.error('console errors:', errors.slice(0, 10));
  process.exitCode = 1;
} finally {
  await browser.close();
  srv.kill();
}
