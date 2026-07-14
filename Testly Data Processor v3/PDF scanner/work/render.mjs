import * as mupdf from "mupdf";
import fs from "fs";
const jobs = [
  ["EN","../RRB-Group-D-CBT-1-Paper_2-2-2026_S1.pdf","pages_en"],
  ["HI","../RRB-Group-D-CBT-1-Paper_02-02-2026_S1-Hindi.pdf","pages_hi"],
];
const onlyFirst = process.argv[2] === "first";
const DPI = 200;
const scale = DPI/72;
for (const [label,f,dir] of jobs) {
  const doc = mupdf.Document.openDocument(fs.readFileSync(f), "application/pdf");
  const n = doc.countPages();
  const limit = onlyFirst ? 1 : n;
  for (let i=0;i<limit;i++){
    const page = doc.loadPage(i);
    const pix = page.toPixmap(mupdf.Matrix.scale(scale,scale), mupdf.ColorSpace.DeviceRGB, false, true);
    const png = pix.asPNG();
    const out = `${dir}/p${String(i+1).padStart(2,"0")}.png`;
    fs.writeFileSync(out, png);
    console.log(label, out, `${pix.getWidth()}x${pix.getHeight()}`);
  }
}
