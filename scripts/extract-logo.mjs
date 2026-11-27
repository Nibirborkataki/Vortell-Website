import sharp from 'sharp';
const src = process.argv[2];
const img = sharp(src);
const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
const W = info.width, C = info.channels;
const px = (x, y) => { const i = (y * W + x) * C; return [data[i], data[i + 1], data[i + 2]]; };
const bg = px(20, 20);
console.log('bg', bg);
const diff = (p) => Math.max(...p.map((v, k) => Math.abs(v - bg[k])));
// find bounding boxes of content rows within a region
function bbox(x0, y0, x1, y1) {
  let minx = 1e9, miny = 1e9, maxx = -1, maxy = -1;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (diff(px(x, y)) > 25) {
    minx = Math.min(minx, x); maxx = Math.max(maxx, x); miny = Math.min(miny, y); maxy = Math.max(maxy, y);
  }
  return { minx, miny, maxx, maxy };
}
async function cut(name, b, pad = 4) {
  const x0 = b.minx - pad, y0 = b.miny - pad, w = b.maxx - b.minx + pad * 2, h = b.maxy - b.miny + pad * 2;
  const out = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const p = px(x0 + x, y0 + y);
    const a = Math.min(1, diff(p) / 90);
    const o = (y * w + x) * 4;
    for (let k = 0; k < 3; k++) out[o + k] = a > 0 ? Math.max(0, Math.min(255, Math.round((p[k] - (1 - a) * bg[k]) / a))) : 0;
    out[o + 3] = Math.round(a * 255);
  }
  await sharp(out, { raw: { width: w, height: h, channels: 4 } }).png().toFile(`src/assets/${name}.png`);
  console.log(name, w, h, b);
}
await cut('wordmark', bbox(780, 520, 1140, 625));
await cut('tagline', bbox(740, 645, 1180, 700));
console.log('vmark', bbox(800, 290, 1120, 510));
