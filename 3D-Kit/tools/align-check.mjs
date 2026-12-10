import { readFileSync, writeFileSync } from "node:fs";
import { Resvg } from "@resvg/resvg-js";
import { PNG } from "pngjs";

/** bbox of non-transparent pixels */
function bbox(png) {
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for (let y = 0; y < png.height; y++)
    for (let x = 0; x < png.width; x++) {
      if (png.data[(y * png.width + x) * 4 + 3] > 24) {
        if (x < x0) x0 = x; if (x > x1) x1 = x;
        if (y < y0) y0 = y; if (y > y1) y1 = y;
      }
    }
  return { x0, x1, y0, y1, w: x1 - x0 + 1, h: y1 - y0 + 1 };
}

// 1. design silhouette (1 unit = 1 px)
const designSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="640" viewBox="0 0 600 640"><g fill="#C81018">
<path d="M232 74 C210 86 176 101 146 116 C153 158 160 202 164 248 C168 308 171 365 168 424 C166 476 162 524 157 568 Q300 594 443 568 C438 524 434 476 432 424 C429 365 432 308 436 248 C440 202 447 158 454 116 C424 101 390 86 368 74 Q300 88 232 74 Z"/>
<path d="M234 76 C206 90 174 103 146 116 C113 140 78 184 44 238 L119 294 C138 272 152 256 166 247 C184 185 207 128 234 76 Z"/>
<path d="M366 76 C394 90 426 103 454 116 C487 140 522 184 556 238 L481 294 C462 272 448 256 434 247 C416 185 393 128 366 76 Z"/>
</g></svg>`;
const design = PNG.sync.read(new Resvg(designSvg).render().asPng());
const db = bbox(design);

// 2. 3D shell front silhouette, orthographic projection of raw POSITION
const buf = readFileSync("proof/proto-uv.glb");
const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
let off = 12, json = null, bin = null;
while (off < dv.getUint32(8, true)) {
  const len = dv.getUint32(off, true), type = dv.getUint32(off + 4, true);
  const body = new Uint8Array(buf.buffer, buf.byteOffset + off + 8, len);
  if (type === 0x4e4f534a) json = JSON.parse(new TextDecoder().decode(body));
  else if (type === 0x004e4942) bin = body;
  off += 8 + len;
}
const SCALE = 16; // px per cm
const W = 900, H = 1200;
const img = new PNG({ width: W, height: H });
const put = (x, y) => { if (x < 0 || y < 0 || x >= W || y >= H) return; const i = (y * W + x) * 4; img.data[i] = 200; img.data[i+1] = 16; img.data[i+2] = 24; img.data[i+3] = 255; };
const dvv = new DataView(bin.buffer, bin.byteOffset, bin.byteLength);
function floats(ai) {
  const a = json.accessors[ai], bv = json.bufferViews[a.bufferView];
  const stride = bv.byteStride ?? 12;
  const base = (bv.byteOffset ?? 0) + (a.byteOffset ?? 0);
  const out = new Float32Array(a.count * 3);
  for (let i = 0; i < a.count; i++)
    for (let k = 0; k < 3; k++) out[i * 3 + k] = dvv.getFloat32(base + i * stride + k * 4, true);
  return out;
}
function indices(ai) {
  const a = json.accessors[ai], bv = json.bufferViews[a.bufferView];
  const base = (bv.byteOffset ?? 0) + (a.byteOffset ?? 0);
  if (a.componentType === 5125) return new Uint32Array(bin.buffer, bin.byteOffset + base, a.count);
  if (a.componentType === 5123) return new Uint16Array(bin.buffer, bin.byteOffset + base, a.count);
  return new Uint8Array(bin.buffer, bin.byteOffset + base, a.count);
}
for (const m of json.meshes) {
  const prim = m.primitives[0];
  const P = floats(prim.attributes.POSITION);
  const I = prim.indices != null ? indices(prim.indices) : null;
  const px = (i) => W / 2 + P[i * 3] * 100 * SCALE;
  const py = (i) => 80 + (74 - P[i * 3 + 1] * 100) * SCALE;
  const tris = I ? I.length / 3 : P.length / 9;
  for (let t = 0; t < tris; t++) {
    const ia = I ? I[t * 3] : t * 3, ib = I ? I[t * 3 + 1] : t * 3 + 1, ic = I ? I[t * 3 + 2] : t * 3 + 2;
    const x0 = px(ia), y0 = py(ia), x1 = px(ib), y1 = py(ib), x2 = px(ic), y2 = py(ic);
    const minX = Math.floor(Math.min(x0, x1, x2)), maxX = Math.ceil(Math.max(x0, x1, x2));
    const minY = Math.floor(Math.min(y0, y1, y2)), maxY = Math.ceil(Math.max(y0, y1, y2));
    const den = (y1 - y2) * (x0 - x2) + (x2 - x1) * (y0 - y2);
    if (Math.abs(den) < 1e-9) continue;
    for (let y = minY; y <= maxY; y++) for (let x = minX; x <= maxX; x++) {
      const l0 = ((y1 - y2) * (x + 0.5 - x2) + (x2 - x1) * (y + 0.5 - y2)) / den;
      const l1 = ((y2 - y0) * (x + 0.5 - x2) + (x0 - x2) * (y + 0.5 - y2)) / den;
      const l2 = 1 - l0 - l1;
      if (l0 < -0.002 || l1 < -0.002 || l2 < -0.002) continue;
      put(x, y);
    }
  }
}
const sb = bbox(img);

function cropScale(src, b, targetH) {
  const s = targetH / b.h;
  const outW = Math.round(b.w * s), outH = Math.round(targetH);
  const out = new PNG({ width: outW, height: outH });
  for (let y = 0; y < outH; y++) for (let x = 0; x < outW; x++) {
    const sx = b.x0 + Math.min(b.w - 1, Math.floor(x / s));
    const sy = b.y0 + Math.min(b.h - 1, Math.floor(y / s));
    const si = (sy * src.width + sx) * 4, di = (y * outW + x) * 4;
    out.data[di] = src.data[si]; out.data[di+1] = src.data[si+1];
    out.data[di+2] = src.data[si+2]; out.data[di+3] = src.data[si+3];
  }
  return out;
}

const TARGET_H = 900;
const A = cropScale(design, db, TARGET_H);
const B = cropScale(img, sb, TARGET_H);
const PAD = 60;
const sheet = new PNG({ width: A.width + B.width + PAD * 3, height: TARGET_H + 140 });
sheet.data.fill(255);
const blit = (src, dx, dy) => {
  for (let y = 0; y < src.height; y++) for (let x = 0; x < src.width; x++) {
    const si = (y * src.width + x) * 4, di = ((dy + y) * sheet.width + dx + x) * 4;
    if (src.data[si + 3] < 8) continue;
    sheet.data[di] = src.data[si]; sheet.data[di+1] = src.data[si+1];
    sheet.data[di+2] = src.data[si+2]; sheet.data[di+3] = 255;
  }
};
blit(A, PAD, 70);
blit(B, PAD * 2 + A.width, 70);
writeFileSync("proof/align-check.png", PNG.sync.write(sheet));

console.log(`design aspect W/H = ${(db.w / db.h).toFixed(3)}   (${db.w}x${db.h})`);
console.log(`shell  aspect W/H = ${(sb.w / sb.h).toFixed(3)}   (${sb.w}x${sb.h})`);
console.log(`=> to match the design the shell needs W/H ${(db.w / db.h).toFixed(3)}, i.e. ${(((db.w/db.h)/(sb.w/sb.h)-1)*100).toFixed(1)}% wider at the same height`);
