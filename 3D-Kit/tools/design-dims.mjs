import { readFileSync } from "node:fs";
import { Resvg } from "@resvg/resvg-js";
import { PNG } from "pngjs";

// Silhouette-only render of the approved flat-lay outline, 1 unit = 1 px.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="640" viewBox="0 0 600 640">
<g fill="#000">
<path d="M232 74 C210 86 176 101 146 116 C153 158 160 202 164 248 C168 308 171 365 168 424 C166 476 162 524 157 568 Q300 594 443 568 C438 524 434 476 432 424 C429 365 432 308 436 248 C440 202 447 158 454 116 C424 101 390 86 368 74 Q300 88 232 74 Z"/>
<path d="M234 76 C206 90 174 103 146 116 C113 140 78 184 44 238 L119 294 C138 272 152 256 166 247 C184 185 207 128 234 76 Z"/>
<path d="M366 76 C394 90 426 103 454 116 C487 140 522 184 556 238 L481 294 C462 272 448 256 434 247 C416 185 393 128 366 76 Z"/>
</g></svg>`;
const png = PNG.sync.read(new Resvg(svg).render().asPng());
const W = png.width, H = png.height;
const a = (x, y) => png.data[(y * W + x) * 4 + 3];

let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
const rowSpan = new Map();
for (let y = 0; y < H; y++) {
  let lo = 1e9, hi = -1e9;
  for (let x = 0; x < W; x++) if (a(x, y) > 20) { if (x < lo) lo = x; if (x > hi) hi = x; }
  if (hi >= lo) {
    rowSpan.set(y, [lo, hi]);
    minX = Math.min(minX, lo); maxX = Math.max(maxX, hi);
    minY = Math.min(minY, y); maxY = Math.max(maxY, y);
  }
}
const w = maxX - minX + 1, h = maxY - minY + 1;
console.log(`DESIGN overall  x ${minX}..${maxX} (w=${w})  y ${minY}..${maxY} (h=${h})  W/H=${(w/h).toFixed(3)}`);
for (const y of [76, 120, 160, 200, 247, 300, 380, 470, 550, 568, 590]) {
  const s = rowSpan.get(y);
  if (s) console.log(`  row ${String(y).padStart(3)}  x ${String(s[0]).padStart(3)}..${String(s[1]).padStart(3)}  width=${s[1]-s[0]+1}`);
}
// widest row and its y
let best = [0, 0];
for (const [y, [lo, hi]] of rowSpan) if (hi - lo > best[0]) best = [hi - lo, y];
console.log(`WIDEST row    y=${best[1]}  span=${best[0]}`);
