/* Three silhouettes at equal height, rendered into one PNG:
 *   A = approved flat-lay (the design)
 *   B = shell as built
 *   C = shell stretched to A's width  <-- what "align by scaling" looks like
 * Everything is drawn 1:1 from the two masks, so nothing here is a sketch. */
import { readFileSync, writeFileSync } from "node:fs";
import { Resvg } from "@resvg/resvg-js";
import { PNG } from "pngjs";

/* ---------- shared: trim a mask to its ink box ------------------------- */
function trim(png) {
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for (let y = 0; y < png.height; y++)
    for (let x = 0; x < png.width; x++)
      if (png.data[(y * png.width + x) * 4 + 3] > 20) {
        if (x < x0) x0 = x; if (x > x1) x1 = x;
        if (y < y0) y0 = y; if (y > y1) y1 = y;
      }
  return { png, x0, y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
}

/* ---------- A: design silhouette -------------------------------------- */
const DESIGN_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="640" viewBox="0 0 600 640">
<g fill="#fff">
<path d="M232 74 C210 86 176 101 146 116 C153 158 160 202 164 248 C168 308 171 365 168 424 C166 476 162 524 157 568 Q300 594 443 568 C438 524 434 476 432 424 C429 365 432 308 436 248 C440 202 447 158 454 116 C424 101 390 86 368 74 Q300 88 232 74 Z"/>
<path d="M234 76 C206 90 174 103 146 116 C113 140 78 184 44 238 L119 294 C138 272 152 256 166 247 C184 185 207 128 234 76 Z"/>
<path d="M366 76 C394 90 426 103 454 116 C487 140 522 184 556 238 L481 294 C462 272 448 256 434 247 C416 185 393 128 366 76 Z"/>
</g></svg>`;
const D = trim(PNG.sync.read(new Resvg(DESIGN_SVG).render().asPng()));

/* ---------- B: shell, from the GLB ------------------------------------ */
const buf = readFileSync("proof/proto-uv.glb");
const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
const jl = dv.getUint32(12, true);
const json = JSON.parse(new TextDecoder().decode(new Uint8Array(buf.buffer, buf.byteOffset + 20, jl)));
const bin = new Uint8Array(buf.buffer, buf.byteOffset + 20 + jl + 8);
const bdv = new DataView(bin.buffer, bin.byteOffset, bin.byteLength);
const floats = (ai) => {
  const a = json.accessors[ai], v = json.bufferViews[a.bufferView];
  const stride = v.byteStride ?? 12, base = (v.byteOffset ?? 0) + (a.byteOffset ?? 0);
  const out = new Float32Array(a.count * 3);
  for (let i = 0; i < a.count; i++) for (let k = 0; k < 3; k++) out[i*3+k] = bdv.getFloat32(base + i*stride + k*4, true);
  return out;
};
const indices = (ai) => {
  const a = json.accessors[ai], v = json.bufferViews[a.bufferView];
  const base = (v.byteOffset ?? 0) + (a.byteOffset ?? 0);
  if (a.componentType === 5125) return new Uint32Array(bin.buffer, bin.byteOffset + base, a.count);
  if (a.componentType === 5123) return new Uint16Array(bin.buffer, bin.byteOffset + base, a.count);
  return new Uint8Array(bin.buffer, bin.byteOffset + base, a.count);
};
const PPCM = 14, PAD = 40, SW = 1100, SH = 1200;
const shell = new PNG({ width: SW, height: SH });
const put = (x, y) => {
  if (x < 0 || y < 0 || x >= SW || y >= SH) return;
  const i = (y * SW + x) * 4;
  shell.data[i] = 255; shell.data[i+1] = 255; shell.data[i+2] = 255; shell.data[i+3] = 255;
};
for (const m of json.meshes) {
  const prim = m.primitives[0];
  const P = floats(prim.attributes.POSITION);
  const I = prim.indices != null ? indices(prim.indices) : null;
  const px = (i) => SW / 2 + P[i*3] * 100 * PPCM;
  const py = (i) => PAD + (73 - P[i*3+1] * 100) * PPCM;
  const tris = I ? I.length / 3 : P.length / 9;
  for (let t = 0; t < tris; t++) {
    const ia = I ? I[t*3] : t*3, ib = I ? I[t*3+1] : t*3+1, ic = I ? I[t*3+2] : t*3+2;
    const x0=px(ia), y0=py(ia), x1=px(ib), y1=py(ib), x2=px(ic), y2=py(ic);
    const den = (y1-y2)*(x0-x2)+(x2-x1)*(y0-y2);
    if (Math.abs(den) < 1e-9) continue;
    for (let y = Math.floor(Math.min(y0,y1,y2)); y <= Math.ceil(Math.max(y0,y1,y2)); y++)
      for (let x = Math.floor(Math.min(x0,x1,x2)); x <= Math.ceil(Math.max(x0,x1,x2)); x++) {
        const l0 = ((y1-y2)*(x+0.5-x2)+(x2-x1)*(y+0.5-y2))/den;
        const l1 = ((y2-y0)*(x+0.5-x2)+(x0-x2)*(y+0.5-y2))/den;
        if (l0 < -0.002 || l1 < -0.002 || 1-l0-l1 < -0.002) continue;
        put(x, y);
      }
  }
}
const S = trim(shell);

/* ---------- blit helper ------------------------------------------------ */
const HT = 600, GAP = 90, MARGIN = 50, CAPTION = 54;
const wA = Math.round((D.w / D.h) * HT);
const wB = Math.round((S.w / S.h) * HT);
const wC = wA;                       // stretched to A's width: same W/H as A
const TW = wA + wB + wC + GAP * 2 + MARGIN * 2;
const TH = HT + CAPTION + MARGIN * 2;
const out = new PNG({ width: TW, height: TH });
for (let i = 0; i < out.width * out.height; i++) {
  out.data[i*4] = 244; out.data[i*4+1] = 245; out.data[i*4+2] = 247; out.data[i*4+3] = 255;
}
/** draw src's ink box into dest at (dx,dy) sized (dw,dh) in `tone` */
function blit(src, dx, dy, dw, dh, [r, g, b], alpha) {
  for (let y = 0; y < dh; y++) {
    const sy = src.y0 + Math.min(src.h - 1, Math.floor((y / dh) * src.h));
    for (let x = 0; x < dw; x++) {
      const sx = src.x0 + Math.min(src.w - 1, Math.floor((x / dw) * src.w));
      if (src.png.data[(sy * src.png.width + sx) * 4 + 3] < 40) continue;
      const ox = dx + x, oy = dy + y;
      if (ox < 0 || oy < 0 || ox >= out.width || oy >= out.height) continue;
      const i = (oy * out.width + ox) * 4;
      out.data[i]     = Math.round(out.data[i]     * (1 - alpha) + r * alpha);
      out.data[i + 1] = Math.round(out.data[i + 1] * (1 - alpha) + g * alpha);
      out.data[i + 2] = Math.round(out.data[i + 2] * (1 - alpha) + b * alpha);
      out.data[i + 3] = 255;
    }
  }
}
const top = MARGIN;
blit(D, MARGIN, top, wA, HT, [176, 22, 30], 1);
blit(S, MARGIN + wA + GAP, top, wB, HT, [26, 92, 190], 1);
blit(S, MARGIN + wA + GAP + wB + GAP, top, wC, HT, [26, 92, 190], 0.30);
writeFileSync("proof/scale-compare.png", PNG.sync.write(out));
console.log(`A design      ${D.w}x${D.h}  W/H ${(D.w/D.h).toFixed(3)}  drawn ${wA}px wide`);
console.log(`B shell       ${S.w}x${S.h}  W/H ${(S.w/S.h).toFixed(3)}  drawn ${wB}px wide`);
console.log(`C B stretched ${wC}x${HT}px  -> to reach A's width the shell must stretch ${(wA/wB).toFixed(2)}x`);
console.log("wrote proof/scale-compare.png", TW + "x" + TH);
