/* Rasterise a GLB's silhouette as a binary mask and measure its envelope.
 * Importable: silhouetteOf(glbPath) -> { png, w, h, W, H } in cm. */
import { readFileSync } from "node:fs";
import { PNG } from "pngjs";

export function silhouetteOf(glbPath, ppcm = 12) {
  const buf = readFileSync(glbPath);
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

  // glTF frame: +Y is up (verified against dims.mjs), +X is right, metres.
  const SW = 1200, SH = 1200, PAD = 60;
  const png = new PNG({ width: SW, height: SH });
  const put = (x, y) => {
    if (x < 0 || y < 0 || x >= SW || y >= SH) return;
    const i = (y * SW + x) * 4;
    png.data[i] = 255; png.data[i+1] = 255; png.data[i+2] = 255; png.data[i+3] = 255;
  };
  const px = (v) => SW / 2 + v * 100 * ppcm;
  const py = (v) => PAD + (76 - v * 100) * ppcm;

  for (const m of json.meshes) {
    const prim = m.primitives[0];
    const P = floats(prim.attributes.POSITION);
    const I = prim.indices != null ? indices(prim.indices) : null;
    const tris = I ? I.length / 3 : P.length / 9;
    for (let t = 0; t < tris; t++) {
      const ia = I ? I[t*3] : t*3, ib = I ? I[t*3+1] : t*3+1, ic = I ? I[t*3+2] : t*3+2;
      const x0=px(P[ia*3]), y0=py(P[ia*3+1]), x1=px(P[ib*3]), y1=py(P[ib*3+1]), x2=px(P[ic*3]), y2=py(P[ic*3+1]);
      const den = (y1-y2)*(x0-x2)+(x2-x1)*(y0-y2);
      if (Math.abs(den) < 1e-9) continue;
      const yA = Math.floor(Math.min(y0,y1,y2)), yB = Math.ceil(Math.max(y0,y1,y2));
      const xA = Math.floor(Math.min(x0,x1,x2)), xB = Math.ceil(Math.max(x0,x1,x2));
      for (let y = yA; y <= yB; y++) for (let x = xA; x <= xB; x++) {
        const l0 = ((y1-y2)*(x+0.5-x2)+(x2-x1)*(y+0.5-y2))/den;
        const l1 = ((y2-y0)*(x+0.5-x2)+(x0-x2)*(y+0.5-y2))/den;
        if (l0 < -0.002 || l1 < -0.002 || 1-l0-l1 < -0.002) continue;
        put(x, y);
      }
    }
  }
  return { png, ppcm, originTop: PAD };
}

/** Measure envelope + per-height spans of a mask. */
export function measure(png) {
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  const spans = new Map();
  for (let y = 0; y < png.height; y++) {
    let lo = 1e9, hi = -1e9;
    for (let x = 0; x < png.width; x++) {
      if (png.data[(y * png.width + x) * 4 + 3] > 20) { if (x < lo) lo = x; if (x > hi) hi = x; }
    }
    if (hi >= lo) {
      spans.set(y, [lo, hi]);
      if (lo < x0) x0 = lo; if (hi > x1) x1 = hi;
      if (y < y0) y0 = y; if (y > y1) y1 = y;
    }
  }
  return { x0, x1, y0, y1, w: x1-x0+1, h: y1-y0+1, spans };
}
