import { createWorker } from 'tesseract.js';
import { PNG } from 'pngjs';
import fs from 'fs';

const imgPath = process.argv[2] || 'pages_en/p03.png';
const lang = process.argv[3] || 'eng';

const png = PNG.sync.read(fs.readFileSync(imgPath));
const { width, height, data } = png;

function classifyRegion(x0,y0,x1,y1){
  let green=0, red=0, chroma=0;
  x0=Math.max(0,x0|0); y0=Math.max(0,y0|0); x1=Math.min(width,x1|0); y1=Math.min(height,y1|0);
  for(let y=y0;y<y1;y++){
    for(let x=x0;x<x1;x++){
      const i=(width*y+x)<<2;
      const r=data[i],g=data[i+1],b=data[i+2];
      const mx=Math.max(r,g,b), mn=Math.min(r,g,b);
      if(mx-mn < 40) continue;         // skip gray/black/white
      if(mx > 245 && mn > 200) continue; // skip near-white
      chroma++;
      // green: g dominant
      if(g>=r && g>=b && (g-r)>25) green++;
      // red: r dominant over g and b
      else if(r>g && r>b && (r-g)>40 && (r-b)>40) red++;
    }
  }
  const verdict = green>red ? 'GREEN(correct)' : (red>green?'red(wrong)':'?');
  return {green,red,chroma,verdict};
}

const worker = await createWorker(lang);
const { data: ocr } = await worker.recognize(imgPath, {}, { blocks: true });
await worker.terminate();

const optRe = /(?:^|\W)([A-D])[.\)]/;
for (const b of ocr.blocks||[]) for(const p of b.paragraphs||[]) for(const l of p.lines||[]){
  const t=l.text.replace(/\n/g,' ').trim();
  const m=t.match(optRe);
  if(!m) continue;
  const {x0,y0,x1,y1}=l.bbox;
  const c=classifyRegion(x0,y0,x1,y1);
  console.log(`opt ${m[1]} | ${c.verdict.padEnd(15)} g=${c.green} r=${c.red} | ${t.slice(0,60)}`);
}
