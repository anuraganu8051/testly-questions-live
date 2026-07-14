import { createWorker } from 'tesseract.js';
import fs from 'fs';
const dir='pages_hi';
const files = fs.readdirSync(dir).filter(f=>f.endsWith('.png')).sort();
const worker = await createWorker(['hin','eng']);
const pages = [];
for (const f of files){
  const { data } = await worker.recognize(`${dir}/${f}`, {}, { blocks: true });
  const lines = [];
  for (const b of data.blocks||[]) for(const p of b.paragraphs||[]) for(const l of p.lines||[]){
    lines.push({ text: l.text.replace(/\n/g,' ').trim(), bbox: l.bbox, conf: Math.round(l.confidence) });
  }
  pages.push({ file: f, lines });
  console.error(`${f} -> ${lines.length} lines`);
}
await worker.terminate();
fs.writeFileSync('ocr_hi.json', JSON.stringify(pages));
console.error('DONE HI');
