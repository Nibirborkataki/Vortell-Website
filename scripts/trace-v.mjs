import sharp from 'sharp';
import potrace from 'potrace';
import fs from 'fs';
const src = process.argv[2];
const buf = await sharp(src).extract({ left: 828, top: 303, width: 264, height: 200 })
  .resize({ width: 264 * 4, kernel: 'lanczos3' }).greyscale().threshold(220).png().toBuffer();
potrace.trace(buf, { threshold: 128, turdSize: 40, optTolerance: 1.2, alphaMax: 1.0 }, (err, svg) => {
  if (err) throw err;
  const d = [...svg.matchAll(/ d="([^"]+)"/g)].map(m => m[1]).join(' ');
  fs.writeFileSync('scripts/vpath.txt', d);
  console.log(svg.slice(0, 300), d.length);
});
