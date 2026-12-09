// tools/proof.mjs
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import { PNG } from "pngjs";

// src/lib/kitUV.ts
var TORSO_CROP = { x0: 146, x1: 454, y0: 40, y1: 612 };
var TORSO_CROP_BACK = { x0: 146, x1: 454, y0: 40, y1: 600 };
var SLEEVE_L_CROP = { x0: 40, x1: 240, y0: 68, y1: 300 };
var SLEEVE_R_CROP = { x0: 360, x1: 560, y0: 68, y1: 300 };
var COLLAR_CROP = { x0: 470, x1: 594, y0: 330, y1: 470 };
var TAPE_CROP = { x0: 470, x1: 594, y0: 486, y1: 522 };
var ATLAS_ISLANDS = {
  torsoFront: {
    key: "torso-front",
    rect: { x: 8e-3, y: 8e-3, w: 0.33, h: 0.585 },
    crop: TORSO_CROP,
    side: "front"
  },
  torsoBack: {
    key: "torso-back",
    rect: { x: 0.345, y: 8e-3, w: 0.33, h: 0.585 },
    crop: TORSO_CROP_BACK,
    side: "back"
  },
  sleeveFrontL: {
    key: "sleeve-front-l",
    rect: { x: 0.688, y: 8e-3, w: 0.147, h: 0.16 },
    crop: SLEEVE_L_CROP,
    side: "front"
  },
  sleeveFrontR: {
    key: "sleeve-front-r",
    rect: { x: 0.843, y: 8e-3, w: 0.147, h: 0.16 },
    crop: SLEEVE_R_CROP,
    side: "front"
  },
  sleeveBackL: {
    key: "sleeve-back-l",
    rect: { x: 0.688, y: 0.176, w: 0.147, h: 0.16 },
    crop: SLEEVE_L_CROP,
    side: "back"
  },
  sleeveBackR: {
    key: "sleeve-back-r",
    rect: { x: 0.843, y: 0.176, w: 0.147, h: 0.16 },
    crop: SLEEVE_R_CROP,
    side: "back"
  },
  collar: {
    key: "collar-strip",
    rect: { x: 0.688, y: 0.352, w: 0.302, h: 0.1014 },
    crop: COLLAR_CROP,
    side: "front"
  },
  tape: {
    key: "neck-tape",
    rect: { x: 0.688, y: 0.47, w: 0.302, h: 0.0614 },
    crop: TAPE_CROP,
    side: "front"
  }
};
var ISLAND_ORDER = [
  ATLAS_ISLANDS.torsoFront,
  ATLAS_ISLANDS.torsoBack,
  ATLAS_ISLANDS.sleeveFrontL,
  ATLAS_ISLANDS.sleeveFrontR,
  ATLAS_ISLANDS.sleeveBackL,
  ATLAS_ISLANDS.sleeveBackR,
  ATLAS_ISLANDS.collar,
  ATLAS_ISLANDS.tape
];
function islandUV(rect, u, v) {
  return [rect.x + u * rect.w, rect.y + (1 - v) * rect.h];
}
var FRONT_ROWS = [
  [0, 598],
  [24.5, 372],
  [48.55, 247],
  [57, 196],
  [65.5, 140],
  [71.4, 56]
];
var FLAT_HALF_WIDTH = [
  [112, 154],
  [140, 148],
  [200, 140],
  [248, 136],
  [372, 133],
  [424, 132],
  [500, 137],
  [568, 143]
];
var CROP_HALF = 154;
var BACK_ROWS = [
  [0, 576],
  [24.5, 372],
  [48.55, 247],
  [57, 194],
  [71.4, 64]
];
function piecewiseLinear(knots, x) {
  if (x <= knots[0][0]) return knots[0][1];
  for (let i = 0; i < knots.length - 1; i++) {
    const [x0, y0] = knots[i];
    const [x1, y1] = knots[i + 1];
    if (x <= x1) return y0 + (y1 - y0) * (x - x0) / (x1 - x0);
  }
  return knots[knots.length - 1][1];
}
var dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
var norm3 = (a) => {
  const L = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / L, a[1] / L, a[2] / L];
};
function principalAxis(pts, centroid) {
  const m = [0, 0, 0, 0, 0, 0, 0, 0, 0];
  for (const p of pts) {
    const d = [p[0] - centroid[0], p[1] - centroid[1], p[2] - centroid[2]];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) m[r * 3 + c] += d[r] * d[c];
  }
  let v = [0.31, 0.43, 0.85];
  for (let it = 0; it < 32; it++) {
    const nx = m[0] * v[0] + m[1] * v[1] + m[2] * v[2];
    const ny = m[3] * v[0] + m[4] * v[1] + m[5] * v[2];
    const nz = m[6] * v[0] + m[7] * v[1] + m[8] * v[2];
    v = norm3([nx, ny, nz]);
  }
  return v;
}
var clamp01 = (x) => Math.min(1, Math.max(0, x));
var bucketIndex = (a, n) => {
  const f = Math.floor((a + Math.PI) / (2 * Math.PI) * n);
  return Number.isFinite(f) ? Math.min(n - 1, Math.max(0, f)) : 0;
};
function unwrapTorso(pos, out) {
  const n = pos.length / 3;
  let aMax = 1e-6;
  let yMax = 0;
  for (let i = 0; i < n; i++) {
    const ax = Math.abs(pos[i * 3]);
    if (ax > aMax) aMax = ax;
    if (pos[i * 3 + 1] > yMax) yMax = pos[i * 3 + 1];
  }
  const zScale = yMax / 71.56;
  for (let i = 0; i < n; i++) {
    const x = pos[i * 3];
    const y = pos[i * 3 + 1];
    const z = pos[i * 3 + 2];
    const a = Math.atan2(x, z);
    const isFront = Math.abs(a) <= Math.PI / 2;
    const island = isFront ? ATLAS_ISLANDS.torsoFront : ATLAS_ISLANDS.torsoBack;
    const crop = island.crop;
    const yFlat = piecewiseLinear(isFront ? FRONT_ROWS : BACK_ROWS, y / zScale);
    const frac = Math.min(1, Math.abs(x) / aMax);
    const edge = Math.min(1, piecewiseLinear(FLAT_HALF_WIDTH, yFlat) / CROP_HALF);
    const sign = x >= 0 ? 1 : -1;
    const u = isFront ? 0.5 + 0.5 * frac * edge * sign : 0.5 - 0.5 * frac * edge * sign;
    const v = 1 - (yFlat - crop.y0) / (crop.y1 - crop.y0);
    const [tu, tv] = islandUV(island.rect, clamp01(u), clamp01(v));
    out[i * 2] = tu;
    out[i * 2 + 1] = tv;
  }
}
function unwrapSleeve(pos, out, side) {
  const n = pos.length / 3;
  const pts = [];
  const centroid = [0, 0, 0];
  for (let i = 0; i < n; i++) {
    const p = [pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]];
    pts.push(p);
    centroid[0] += p[0];
    centroid[1] += p[1];
    centroid[2] += p[2];
  }
  centroid[0] /= n;
  centroid[1] /= n;
  centroid[2] /= n;
  const axis0 = principalAxis(pts, centroid);
  const outward = Math.sign(centroid[0]) || (side === "R" ? 1 : -1);
  const score = axis0[0] * outward - axis0[1];
  const axis = score >= 0 ? axis0 : [-axis0[0], -axis0[1], -axis0[2]];
  const project = (v) => {
    const d = dot3(v, axis);
    return norm3([v[0] - axis[0] * d, v[1] - axis[1] * d, v[2] - axis[2] * d]);
  };
  const eF = project([0, 0, 1]);
  const upProj = project([0, 1, 0]);
  const orth = dot3(upProj, eF);
  const eUp = norm3([
    upProj[0] - eF[0] * orth,
    upProj[1] - eF[1] * orth,
    upProj[2] - eF[2] * orth
  ]);
  let sMin = Infinity;
  let sMax = -Infinity;
  const proj = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const d = [pts[i][0] - centroid[0], pts[i][1] - centroid[1], pts[i][2] - centroid[2]];
    const t = dot3(d, axis);
    proj[i] = t;
    if (t < sMin) sMin = t;
    if (t > sMax) sMax = t;
  }
  const span = Math.max(1e-6, sMax - sMin);
  const frontIsland = side === "L" ? ATLAS_ISLANDS.sleeveFrontL : ATLAS_ISLANDS.sleeveFrontR;
  const backIsland = side === "L" ? ATLAS_ISLANDS.sleeveBackL : ATLAS_ISLANDS.sleeveBackR;
  for (let i = 0; i < n; i++) {
    const d = [pts[i][0] - centroid[0], pts[i][1] - centroid[1], pts[i][2] - centroid[2]];
    const off = [d[0] - axis[0] * proj[i], d[1] - axis[1] * proj[i], d[2] - axis[2] * proj[i]];
    const phi = Math.atan2(dot3(off, eUp), dot3(off, eF));
    const isFront = Math.abs(phi) <= Math.PI / 2;
    const psi = isFront ? phi : phi > 0 ? phi - Math.PI : phi + Math.PI;
    const u = clamp01(0.5 + psi / Math.PI);
    const s = (proj[i] - sMin) / span;
    const island = isFront ? frontIsland : backIsland;
    const [tu, tv] = islandUV(island.rect, u, 1 - s);
    out[i * 2] = tu;
    out[i * 2 + 1] = tv;
  }
}
function unwrapRing(pos, out, island, buckets = 72) {
  const n = pos.length / 3;
  const lo = new Float32Array(buckets).fill(Infinity);
  const hi = new Float32Array(buckets).fill(-Infinity);
  const ang = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const a = Math.atan2(pos[i * 3], pos[i * 3 + 2]);
    ang[i] = a;
    const b = bucketIndex(a, buckets);
    const y = pos[i * 3 + 1];
    if (y < lo[b]) lo[b] = y;
    if (y > hi[b]) hi[b] = y;
  }
  for (let b = 0; b < buckets; b++) {
    if (!isFinite(lo[b])) lo[b] = 0;
    if (!isFinite(hi[b])) hi[b] = 0;
  }
  for (let i = 0; i < n; i++) {
    const a = ang[i];
    const b = bucketIndex(a, buckets);
    const y = pos[i * 3 + 1];
    const span = Math.max(1e-4, hi[b] - lo[b]);
    const w = clamp01((y - lo[b]) / span);
    const u = clamp01(0.5 + a / (2 * Math.PI));
    const [tu, tv] = islandUV(island.rect, u, w);
    out[i * 2] = tu;
    out[i * 2 + 1] = tv;
  }
}
function unwrapPart(name, pos) {
  const uv = new Float32Array(pos.length / 3 * 2);
  if (name.includes("sleeve")) {
    unwrapSleeve(pos, uv, name.includes("_l") ? "L" : "R");
  } else if (name.includes("collar")) {
    unwrapRing(pos, uv, ATLAS_ISLANDS.collar, 72);
  } else if (name.includes("tape")) {
    unwrapRing(pos, uv, ATLAS_ISLANDS.tape, 48);
  } else {
    unwrapTorso(pos, uv);
  }
  let uMin = Infinity;
  let uMax = -Infinity;
  let vMin = Infinity;
  let vMax = -Infinity;
  for (let i = 0; i < uv.length; i += 2) {
    if (uv[i] < uMin) uMin = uv[i];
    if (uv[i] > uMax) uMax = uv[i];
    if (uv[i + 1] < vMin) vMin = uv[i + 1];
    if (uv[i + 1] > vMax) vMax = uv[i + 1];
  }
  return { uv, stats: { part: name, verts: uv.length / 2, uMin, uMax, vMin, vMax } };
}

// src/lib/glbUV.ts
var GLB_MAGIC = 1179937895;
var CHUNK_JSON = 1313821514;
var CHUNK_BIN = 5130562;
function readFloatAccessor(json, bin, accessorIndex) {
  const acc = json.accessors[accessorIndex];
  if (acc.componentType !== 5126 || acc.type !== "VEC3") {
    throw new Error(`Unsupported POSITION accessor ${accessorIndex} (${acc.type}/${acc.componentType})`);
  }
  const bv = json.bufferViews[acc.bufferView];
  const base = (bv.byteOffset ?? 0) + (acc.byteOffset ?? 0);
  const stride = bv.byteStride ?? 12;
  if (stride === 12) {
    const src = new Float32Array(bin.buffer, bin.byteOffset + base, acc.count * 3);
    return new Float32Array(src);
  }
  const out = new Float32Array(acc.count * 3);
  const dv = new DataView(bin.buffer, bin.byteOffset, bin.byteLength);
  for (let i = 0; i < acc.count; i++) {
    const o = base + i * stride;
    out[i * 3] = dv.getFloat32(o, true);
    out[i * 3 + 1] = dv.getFloat32(o + 4, true);
    out[i * 3 + 2] = dv.getFloat32(o + 8, true);
  }
  return out;
}
function injectParametricUVs(source) {
  const dv = new DataView(source);
  if (dv.getUint32(0, true) !== GLB_MAGIC) throw new Error("Not a binary glTF file");
  const total = dv.getUint32(8, true);
  if (total > source.byteLength) throw new Error("Truncated GLB");
  let offset = 12;
  let json = null;
  let bin = new Uint8Array(0);
  while (offset < total) {
    const chunkLen = dv.getUint32(offset, true);
    const chunkType = dv.getUint32(offset + 4, true);
    const body = new Uint8Array(source, offset + 8, chunkLen);
    if (chunkType === CHUNK_JSON) {
      json = JSON.parse(new TextDecoder().decode(body));
    } else if (chunkType === CHUNK_BIN) {
      bin = body;
    }
    offset += 8 + chunkLen;
  }
  if (!json) throw new Error("GLB has no JSON chunk");
  json.accessors ??= [];
  json.bufferViews ??= [];
  const stats = [];
  const parts = [];
  const blocks = [];
  const meshNodes = /* @__PURE__ */ new Map();
  for (const node of json.nodes ?? []) {
    if (typeof node.mesh === "number" && node.name) meshNodes.set(node.mesh, node.name);
  }
  (json.meshes ?? []).forEach((mesh, meshIndex) => {
    const name = meshNodes.get(meshIndex) ?? mesh.name ?? `mesh-${meshIndex}`;
    let meshUv = null;
    let vertexCount = 0;
    for (const prim of mesh.primitives) {
      const posIndex = prim.attributes.POSITION;
      if (posIndex === void 0) continue;
      const pos = readFloatAccessor(json, bin, posIndex);
      if (!meshUv) {
        const res = unwrapPart(name, pos);
        meshUv = res.uv;
        vertexCount = pos.length / 3;
        stats.push(res.stats);
      }
      prim.attributes.TEXCOORD_0 = -1;
    }
    if (meshUv) {
      parts.push(name);
      blocks.push({ name, uv: meshUv, vertexCount });
    }
  });
  let nextAccessor = json.accessors.length;
  let nextView = json.bufferViews.length;
  let cursor = bin.byteLength;
  const uvAccessorStart = nextAccessor;
  const pendingUv = /* @__PURE__ */ new Map();
  for (const block of blocks) {
    const pad = (4 - cursor % 4) % 4;
    cursor += pad;
    json.bufferViews.push({
      buffer: 0,
      byteOffset: cursor,
      byteLength: block.uv.byteLength,
      target: 34962
      // ARRAY_BUFFER
    });
    const uMin = Math.min(...Array.from(block.uv).filter((_, i) => i % 2 === 0));
    const uMax = Math.max(...Array.from(block.uv).filter((_, i) => i % 2 === 0));
    const vMin = Math.min(...Array.from(block.uv).filter((_, i) => i % 2 === 1));
    const vMax = Math.max(...Array.from(block.uv).filter((_, i) => i % 2 === 1));
    json.accessors.push({
      bufferView: nextView++,
      componentType: 5126,
      count: block.vertexCount,
      type: "VEC2",
      min: [uMin, vMin],
      max: [uMax, vMax]
    });
    pendingUv.set(block.name, nextAccessor++);
    const padBytes = pad;
    cursor += block.uv.byteLength;
    block.padBefore = padBytes;
  }
  (json.meshes ?? []).forEach((mesh, meshIndex) => {
    const name = meshNodes.get(meshIndex) ?? mesh.name ?? `mesh-${meshIndex}`;
    const idx = pendingUv.get(name);
    if (idx === void 0) return;
    for (const prim of mesh.primitives) {
      if (prim.attributes.POSITION !== void 0) prim.attributes.TEXCOORD_0 = idx;
    }
  });
  void uvAccessorStart;
  const newBinLength = cursor;
  const paddedBinLength = newBinLength + (4 - newBinLength % 4) % 4;
  const newBin = new Uint8Array(paddedBinLength);
  newBin.set(bin, 0);
  cursor = bin.byteLength;
  for (const block of blocks) {
    const pad = block.padBefore;
    cursor += pad;
    newBin.set(new Uint8Array(block.uv.buffer, block.uv.byteOffset, block.uv.byteLength), cursor);
    cursor += block.uv.byteLength;
  }
  json.buffers ??= [{ byteLength: 0 }];
  json.buffers[0] = { ...json.buffers[0], byteLength: paddedBinLength };
  delete json.buffers[0].uri;
  let jsonBytes = new TextEncoder().encode(JSON.stringify(json));
  const jsonPad = (4 - jsonBytes.length % 4) % 4;
  if (jsonPad) {
    const padded = new Uint8Array(jsonBytes.length + jsonPad);
    padded.set(jsonBytes);
    padded.fill(32, jsonBytes.length);
    jsonBytes = padded;
  }
  const glbLength = 12 + 8 + jsonBytes.length + 8 + paddedBinLength;
  const out = new ArrayBuffer(glbLength);
  const odv = new DataView(out);
  const ob = new Uint8Array(out);
  odv.setUint32(0, GLB_MAGIC, true);
  odv.setUint32(4, 2, true);
  odv.setUint32(8, glbLength, true);
  odv.setUint32(12, jsonBytes.length, true);
  odv.setUint32(16, CHUNK_JSON, true);
  ob.set(jsonBytes, 20);
  let p = 20 + jsonBytes.length;
  odv.setUint32(p, paddedBinLength, true);
  odv.setUint32(p + 4, CHUNK_BIN, true);
  ob.set(newBin, p + 8);
  return { glb: out, stats, parts };
}

// tools/proof.mjs
var ROOT = process.cwd();
var OUT = join(ROOT, "proof");
var KITS = ["home", "away", "third"];
function renderFlatLays() {
  execFileSync(
    join(ROOT, "node_modules/.bin/esbuild"),
    [
      "tools/render-flatlay.tsx",
      "--bundle",
      "--platform=node",
      "--format=cjs",
      "--outfile=tools/.flatlay.cjs",
      "--loader:.jpg=empty",
      "--loader:.png=empty",
      "--external:react",
      "--external:react-dom/server",
      "--log-level=warning"
    ],
    { cwd: ROOT, stdio: "inherit" }
  );
  execFileSync(process.execPath, ["tools/.flatlay.cjs"], { cwd: ROOT, stdio: "inherit" });
}
function decodeSvg(path, width) {
  const resvg = new Resvg(readFileSync(path, "utf8"), { fitTo: { mode: "width", value: width } });
  return PNG.sync.read(resvg.render().asPng());
}
function blitIsland(atlas, sprite, island, size) {
  const { crop, rect } = island;
  const S = sprite.width / 600;
  const sx = crop.x0 * S;
  const sy = crop.y0 * S;
  const sw = (crop.x1 - crop.x0) * S;
  const sh = (crop.y1 - crop.y0) * S;
  const px = {
    x: Math.round(rect.x * size),
    y: Math.round(rect.y * size),
    w: Math.round(rect.w * size),
    h: Math.round(rect.h * size)
  };
  const scale = Math.min(px.w / sw, px.h / sh);
  const dw = Math.round(sw * scale);
  const dh = Math.round(sh * scale);
  const dx = px.x + Math.round((px.w - dw) / 2);
  const dy = px.y + Math.round((px.h - dh) / 2);
  for (let y = 0; y < dh; y++) {
    for (let x = 0; x < dw; x++) {
      const sxi = Math.min(sprite.width - 1, Math.round(sx + x / dw * sw));
      const syi = Math.min(sprite.height - 1, Math.round(sy + y / dh * sh));
      const si = (syi * sprite.width + sxi) * 4;
      const di = ((dy + y) * size + (dx + x)) * 4;
      atlas.data[di] = sprite.data[si];
      atlas.data[di + 1] = sprite.data[si + 1];
      atlas.data[di + 2] = sprite.data[si + 2];
      atlas.data[di + 3] = 255;
    }
  }
}
function checkerAtlas(size) {
  const atlas = new PNG({ width: size, height: size });
  const tiles = 32;
  const t = size / tiles;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const cx = Math.floor(x / t);
      const cy = Math.floor(y / t);
      const on = (cx + cy) % 2 === 0;
      const i = (y * size + x) * 4;
      atlas.data[i] = on ? 228 : 246;
      atlas.data[i + 1] = on ? 22 : 245;
      atlas.data[i + 2] = on ? 26 : 242;
      atlas.data[i + 3] = 255;
      if (Math.floor(x / t) !== Math.floor((x + 2) / t) || Math.floor(y / t) !== Math.floor((y + 2) / t)) {
        atlas.data[i] = 20;
        atlas.data[i + 1] = 20;
        atlas.data[i + 2] = 24;
      }
    }
  }
  return atlas;
}
function buildAtlas(kit, size) {
  const atlas = new PNG({ width: size, height: size });
  atlas.data.fill(255);
  const sprites = {
    front: decodeSvg(join(OUT, `sprite-${kit}-front.svg`), Math.round(600 * (size / 1024))),
    back: decodeSvg(join(OUT, `sprite-${kit}-back.svg`), Math.round(600 * (size / 1024)))
  };
  for (const island of ISLAND_ORDER) blitIsland(atlas, sprites[island.side], island, size);
  return atlas;
}
function readGlbParts(buf) {
  const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  const jl = dv.getUint32(12, true);
  const json = JSON.parse(buf.subarray(20, 20 + jl).toString("utf8"));
  const binOff = 20 + jl + 8;
  const d = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  const parts = [];
  for (const [mi, mesh] of json.meshes.entries()) {
    const node = (json.nodes ?? []).find((n) => n.mesh === mi);
    const prim = mesh.primitives[0];
    const readVec = (ai, comps) => {
      const a = json.accessors[ai];
      const b = json.bufferViews[a.bufferView];
      const base = binOff + (b.byteOffset ?? 0) + (a.byteOffset ?? 0);
      const out = new Float32Array(a.count * comps);
      for (let i = 0; i < a.count * comps; i++) out[i] = d.getFloat32(base + i * 4, true);
      return out;
    };
    const readIdx = (ai) => {
      const a = json.accessors[ai];
      const b = json.bufferViews[a.bufferView];
      const base = binOff + (b.byteOffset ?? 0) + (a.byteOffset ?? 0);
      const out = new Uint32Array(a.count);
      for (let i = 0; i < a.count; i++) {
        out[i] = a.componentType === 5125 ? d.getUint32(base + i * 4, true) : a.componentType === 5123 ? d.getUint16(base + i * 2, true) : d.getUint8(base + i);
      }
      return out;
    };
    parts.push({
      name: node?.name ?? mesh.name ?? `mesh-${mi}`,
      pos: readVec(prim.attributes.POSITION, 3),
      nor: readVec(prim.attributes.NORMAL, 3),
      uv: readVec(prim.attributes.TEXCOORD_0, 2),
      idx: readIdx(prim.indices)
    });
  }
  return parts;
}
var VIEWS = {
  front: [0, 0, 1],
  back: [0, 0, -1],
  left: [-1, 0, 0],
  right: [1, 0, 0],
  iso: [0.6, 0.24, 0.76]
};
var norm = (v) => {
  const L = Math.hypot(...v) || 1;
  return v.map((c) => c / L);
};
var cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
var dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
function renderView(parts, atlas, viewName, size) {
  const eye = norm(VIEWS[viewName]);
  const right = norm(cross([0, 1, 0], eye));
  const up = cross(eye, right);
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const part of parts) {
    for (let i = 0; i < part.pos.length / 3; i++) {
      const p = [part.pos[i * 3] * 100, part.pos[i * 3 + 1] * 100, part.pos[i * 3 + 2] * 100];
      minX = Math.min(minX, dot(p, right));
      maxX = Math.max(maxX, dot(p, right));
      minY = Math.min(minY, dot(p, up));
      maxY = Math.max(maxY, dot(p, up));
    }
  }
  const pad = 16;
  const scale = (size - pad * 2) / Math.max(maxX - minX, maxY - minY);
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  const png = new PNG({ width: size, height: size });
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const t = y / size;
      png.data[i] = 240 - 26 * t;
      png.data[i + 1] = 242 - 26 * t;
      png.data[i + 2] = 245 - 24 * t;
      png.data[i + 3] = 255;
    }
  }
  const depth = new Float32Array(size * size).fill(-Infinity);
  const sx = [];
  const sy = [];
  for (const part of parts) {
    const n = part.pos.length / 3;
    for (let i = 0; i < n; i++) {
      const p = [part.pos[i * 3] * 100, part.pos[i * 3 + 1] * 100, part.pos[i * 3 + 2] * 100];
      sx[i] = size / 2 + (dot(p, right) - cx) * scale;
      sy[i] = size / 2 - (dot(p, up) - cy) * scale;
    }
    for (let t = 0; t < part.idx.length / 3; t++) {
      const a = part.idx[t * 3];
      const b = part.idx[t * 3 + 1];
      const c = part.idx[t * 3 + 2];
      const X = [sx[a], sx[b], sx[c]];
      const Y = [sy[a], sy[b], sy[c]];
      const area = (X[1] - X[0]) * (Y[2] - Y[0]) - (X[2] - X[0]) * (Y[1] - Y[0]);
      if (Math.abs(area) < 1e-9) continue;
      const D = [
        dot([part.pos[a * 3], part.pos[a * 3 + 1], part.pos[a * 3 + 2]], eye),
        dot([part.pos[b * 3], part.pos[b * 3 + 1], part.pos[b * 3 + 2]], eye),
        dot([part.pos[c * 3], part.pos[c * 3 + 1], part.pos[c * 3 + 2]], eye)
      ];
      const U = [part.uv[a * 2], part.uv[b * 2], part.uv[c * 2]];
      const V = [part.uv[a * 2 + 1], part.uv[b * 2 + 1], part.uv[c * 2 + 1]];
      const N = [a, b, c].map((k) => [
        part.nor[k * 3],
        part.nor[k * 3 + 1],
        part.nor[k * 3 + 2]
      ]);
      const minXi = Math.max(0, Math.floor(Math.min(...X)));
      const maxXi = Math.min(size - 1, Math.ceil(Math.max(...X)));
      const minYi = Math.max(0, Math.floor(Math.min(...Y)));
      const maxYi = Math.min(size - 1, Math.ceil(Math.max(...Y)));
      for (let y = minYi; y <= maxYi; y++) {
        for (let x = minXi; x <= maxXi; x++) {
          const px = x + 0.5;
          const py = y + 0.5;
          const w0 = ((X[1] - px) * (Y[2] - py) - (X[2] - px) * (Y[1] - py)) / area;
          const w1 = ((X[2] - px) * (Y[0] - py) - (X[0] - px) * (Y[2] - py)) / area;
          const w2 = 1 - w0 - w1;
          if (w0 < -1e-6 || w1 < -1e-6 || w2 < -1e-6) continue;
          const dpt = w0 * D[0] + w1 * D[1] + w2 * D[2];
          const di = y * size + x;
          if (dpt <= depth[di]) continue;
          const nn = [
            w0 * N[0][0] + w1 * N[1][0] + w2 * N[2][0],
            w0 * N[0][1] + w1 * N[1][1] + w2 * N[2][1],
            w0 * N[0][2] + w1 * N[1][2] + w2 * N[2][2]
          ];
          const facing = Math.abs(dot(nn, eye));
          const shade = 0.55 + 0.45 * facing;
          const u = w0 * U[0] + w1 * U[1] + w2 * U[2];
          const v = w0 * V[0] + w1 * V[1] + w2 * V[2];
          const ax = Math.min(atlas.width - 1, Math.max(0, Math.round(u * (atlas.width - 1))));
          const ay = Math.min(atlas.height - 1, Math.max(0, Math.round(v * (atlas.height - 1))));
          const ai = (ay * atlas.width + ax) * 4;
          depth[di] = dpt;
          const oi = di * 4;
          png.data[oi] = Math.min(255, png.data[oi] * 0 + atlas.data[ai] * shade);
          png.data[oi + 1] = atlas.data[ai + 1] * shade;
          png.data[oi + 2] = atlas.data[ai + 2] * shade;
          png.data[oi + 3] = 255;
        }
      }
    }
  }
  return png;
}
function tile(images, size) {
  const sheet = new PNG({ width: size * images.length, height: size });
  images.forEach((img, i) => {
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const si = (y * size + x) * 4;
        const di = (y * sheet.width + x + i * size) * 4;
        sheet.data[di] = img.data[si];
        sheet.data[di + 1] = img.data[si + 1];
        sheet.data[di + 2] = img.data[si + 2];
        sheet.data[di + 3] = 255;
      }
    }
  });
  return sheet;
}
var SIZE = Number(process.env.ATLAS_SIZE ?? 2048);
mkdirSync(OUT, { recursive: true });
renderFlatLays();
var glbPath = join(ROOT, "tools/proto.glb");
if (!process.env.SKIP_BUILD) {
  execFileSync(
    join(ROOT, "node_modules/.bin/forma"),
    ["eval", "--scene", "--unit", "cm", "--out", glbPath, join(ROOT, "tools/proto.fp")],
    { cwd: ROOT, stdio: "inherit" }
  );
}
var raw = readFileSync(glbPath);
var injected = injectParametricUVs(
  raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength)
);
for (const kit of process.argv[2] ? [process.argv[2]] : KITS) {
  const atlas = process.env.ATLAS_CHECKER ? checkerAtlas(SIZE) : buildAtlas(kit, SIZE);
  writeFileSync(join(OUT, `${kit}-atlas.png`), PNG.sync.write(atlas));
  const parts = readGlbParts(Buffer.from(injected.glb));
  const views = ["front", "back", "left", "iso"].map((v) => renderView(parts, atlas, v, 640));
  writeFileSync(join(OUT, `${kit}-proof.png`), PNG.sync.write(tile(views, 640)));
  console.log(`proof/${kit}-proof.png  atlas ${SIZE}\xB2  parts ${parts.map((p) => p.name).join(" ")}`);
}
writeFileSync(join(OUT, "proto-uv.glb"), Buffer.from(injected.glb));
