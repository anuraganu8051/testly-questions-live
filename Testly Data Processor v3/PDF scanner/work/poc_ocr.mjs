import { createWorker } from 'tesseract.js';
const img = process.argv[2] || 'pages_en/p03.png';
const lang = process.argv[3] || 'eng';
const worker = await createWorker(lang);
const { data } = await worker.recognize(img, {}, { blocks: true, text: true });
await worker.terminate();
// Traverse blocks -> paragraphs -> lines
const lines = [];
function walk(blocks){
  for (const b of blocks||[]) {
    for (const p of b.paragraphs||[]) {
      for (const l of p.lines||[]) {
        lines.push({ text: l.text.replace(/\n/g,' ').trim(), bbox: l.bbox, conf: Math.round(l.confidence) });
      }
    }
  }
}
walk(data.blocks);
console.log("LINES:", lines.length);
for (const l of lines) console.log(`[${l.bbox.x0},${l.bbox.y0}-${l.bbox.x1},${l.bbox.y1}] c${l.conf} | ${l.text}`);
