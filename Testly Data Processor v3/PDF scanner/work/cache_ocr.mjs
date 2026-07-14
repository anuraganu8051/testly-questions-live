import { createWorker } from 'tesseract.js';
import fs from 'fs';

async function ocrDir(dir, lang, outFile){
  const files = fs.readdirSync(dir).filter(f=>f.endsWith('.png')).sort();
  const worker = await createWorker(lang.split('+'));
  const pages = [];
  for (const f of files){
    const { data } = await worker.recognize(`${dir}/${f}`, {}, { blocks: true });
    const lines = [];
    for (const b of data.blocks||[]) for(const p of b.paragraphs||[]) for(const l of p.lines||[]){
      lines.push({ text: l.text.replace(/\n/g,' ').trim(), bbox: l.bbox, conf: Math.round(l.confidence) });
    }
    pages.push({ file: f, lines });
    console.error(`${outFile}: ${f} -> ${lines.length} lines`);
  }
  await worker.terminate();
  fs.writeFileSync(outFile, JSON.stringify(pages));
}

await ocrDir('pages_en', 'eng', 'ocr_en.json');
await ocrDir('pages_hi', 'hin+eng', 'ocr_hi.json');
console.error('DONE');
