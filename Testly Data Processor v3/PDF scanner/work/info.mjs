import * as mupdf from "mupdf";
import fs from "fs";
for (const [label,f] of [["EN","../RRB-Group-D-CBT-1-Paper_2-2-2026_S1.pdf"],["HI","../RRB-Group-D-CBT-1-Paper_02-02-2026_S1-Hindi.pdf"]]) {
  const doc = mupdf.Document.openDocument(fs.readFileSync(f), "application/pdf");
  console.log(label, "pages:", doc.countPages());
}
