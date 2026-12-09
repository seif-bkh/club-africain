// tools/unwrap-probe.mjs
import { readFileSync, writeFileSync } from "node:fs";

// src/lib/kitUV.ts
var TORSO_CROP = { x0: 146, x1: 454, y0: 40, y1: 612 };
var TORSO_CROP_BACK = { x0: 146, x1: 454, y0: 40, y1: 600 };
var SLEEVE_L_CROP = { x0: 22, x1: 200, y0: 96, y1: 290 };
var SLEEVE_R_CROP = { x0: 400, x1: 578, y0: 96, y1: 290 };
var COLLAR_CROP = { x0: 160, x1: 440, y0: 48, y1: 142 };
var TAPE_CROP = { x0: 236, x1: 364, y0: 70, y1: 96 };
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
    rect: { x: 0.688, y: 0.348, w: 0.302, h: 0.08 },
    crop: COLLAR_CROP,
    side: "front"
  },
  tape: {
    key: "neck-tape",
    rect: { x: 0.688, y: 0.436, w: 0.302, h: 0.03 },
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
  return [rect.x + u * rect.w, 1 - rect.y - rect.h + v * rect.h];
}
var FRONT_ROWS = [
  [0, 598],
  [24.5, 372],
  [48.55, 247],
  [57, 196],
  [65.5, 140],
  [71.4, 56]
];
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
function unwrapTorso(pos, out2) {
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
    const frac = Math.min(1, Math.abs(x) / aMax);
    const sign = x >= 0 ? 1 : -1;
    const u = isFront ? 0.5 + 0.5 * frac * sign : 0.5 - 0.5 * frac * sign;
    const island = isFront ? ATLAS_ISLANDS.torsoFront : ATLAS_ISLANDS.torsoBack;
    const crop = island.crop;
    const yFlat = piecewiseLinear(isFront ? FRONT_ROWS : BACK_ROWS, y / zScale);
    const v = 1 - (yFlat - crop.y0) / (crop.y1 - crop.y0);
    const [tu, tv] = islandUV(island.rect, clamp01(u), clamp01(v));
    out2[i * 2] = tu;
    out2[i * 2 + 1] = tv;
  }
}
function unwrapSleeve(pos, out2, side) {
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
    out2[i * 2] = tu;
    out2[i * 2 + 1] = tv;
  }
}
function unwrapRing(pos, out2, island, buckets = 72) {
  const n = pos.length / 3;
  const lo = new Float32Array(buckets).fill(Infinity);
  const hi = new Float32Array(buckets).fill(-Infinity);
  const ang = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const a = Math.atan2(pos[i * 3], pos[i * 3 + 2]);
    ang[i] = a;
    const b = Math.min(buckets - 1, Math.floor((a + Math.PI) / (2 * Math.PI) * buckets));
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
    const b = Math.min(buckets - 1, Math.floor((a + Math.PI) / (2 * Math.PI) * buckets));
    const y = pos[i * 3 + 1];
    const span = Math.max(1e-4, hi[b] - lo[b]);
    const w = clamp01((y - lo[b]) / span);
    const u = clamp01(0.5 + a / (2 * Math.PI));
    const [tu, tv] = islandUV(island.rect, u, w);
    out2[i * 2] = tu;
    out2[i * 2 + 1] = tv;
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
function readFloatAccessor(json2, bin, accessorIndex) {
  const acc = json2.accessors[accessorIndex];
  if (acc.componentType !== 5126 || acc.type !== "VEC3") {
    throw new Error(`Unsupported POSITION accessor ${accessorIndex} (${acc.type}/${acc.componentType})`);
  }
  const bv = json2.bufferViews[acc.bufferView];
  const base = (bv.byteOffset ?? 0) + (acc.byteOffset ?? 0);
  const stride = bv.byteStride ?? 12;
  if (stride === 12) {
    const src2 = new Float32Array(bin.buffer, bin.byteOffset + base, acc.count * 3);
    return new Float32Array(src2);
  }
  const out2 = new Float32Array(acc.count * 3);
  const dv2 = new DataView(bin.buffer, bin.byteOffset, bin.byteLength);
  for (let i = 0; i < acc.count; i++) {
    const o = base + i * stride;
    out2[i * 3] = dv2.getFloat32(o, true);
    out2[i * 3 + 1] = dv2.getFloat32(o + 4, true);
    out2[i * 3 + 2] = dv2.getFloat32(o + 8, true);
  }
  return out2;
}
function injectParametricUVs(source) {
  const dv2 = new DataView(source);
  if (dv2.getUint32(0, true) !== GLB_MAGIC) throw new Error("Not a binary glTF file");
  const total = dv2.getUint32(8, true);
  if (total > source.byteLength) throw new Error("Truncated GLB");
  let offset = 12;
  let json2 = null;
  let bin = new Uint8Array(0);
  while (offset < total) {
    const chunkLen = dv2.getUint32(offset, true);
    const chunkType = dv2.getUint32(offset + 4, true);
    const body = new Uint8Array(source, offset + 8, chunkLen);
    if (chunkType === CHUNK_JSON) {
      json2 = JSON.parse(new TextDecoder().decode(body));
    } else if (chunkType === CHUNK_BIN) {
      bin = body;
    }
    offset += 8 + chunkLen;
  }
  if (!json2) throw new Error("GLB has no JSON chunk");
  json2.accessors ??= [];
  json2.bufferViews ??= [];
  const stats = [];
  const parts = [];
  const blocks = [];
  const meshNodes = /* @__PURE__ */ new Map();
  for (const node of json2.nodes ?? []) {
    if (typeof node.mesh === "number" && node.name) meshNodes.set(node.mesh, node.name);
  }
  (json2.meshes ?? []).forEach((mesh, meshIndex) => {
    const name = meshNodes.get(meshIndex) ?? mesh.name ?? `mesh-${meshIndex}`;
    let meshUv = null;
    let vertexCount = 0;
    for (const prim of mesh.primitives) {
      const posIndex = prim.attributes.POSITION;
      if (posIndex === void 0) continue;
      const pos = readFloatAccessor(json2, bin, posIndex);
      if (!meshUv) {
        const res2 = unwrapPart(name, pos);
        meshUv = res2.uv;
        vertexCount = pos.length / 3;
        stats.push(res2.stats);
      }
      prim.attributes.TEXCOORD_0 = -1;
    }
    if (meshUv) {
      parts.push(name);
      blocks.push({ name, uv: meshUv, vertexCount });
    }
  });
  let nextAccessor = json2.accessors.length;
  let nextView = json2.bufferViews.length;
  let cursor = bin.byteLength;
  const uvAccessorStart = nextAccessor;
  const pendingUv = /* @__PURE__ */ new Map();
  for (const block of blocks) {
    const pad = (4 - cursor % 4) % 4;
    cursor += pad;
    json2.bufferViews.push({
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
    json2.accessors.push({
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
  (json2.meshes ?? []).forEach((mesh, meshIndex) => {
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
  json2.buffers ??= [{ byteLength: 0 }];
  json2.buffers[0] = { ...json2.buffers[0], byteLength: paddedBinLength };
  delete json2.buffers[0].uri;
  let jsonBytes = new TextEncoder().encode(JSON.stringify(json2));
  const jsonPad = (4 - jsonBytes.length % 4) % 4;
  if (jsonPad) {
    const padded = new Uint8Array(jsonBytes.length + jsonPad);
    padded.set(jsonBytes);
    padded.fill(32, jsonBytes.length);
    jsonBytes = padded;
  }
  const glbLength = 12 + 8 + jsonBytes.length + 8 + paddedBinLength;
  const out2 = new ArrayBuffer(glbLength);
  const odv = new DataView(out2);
  const ob = new Uint8Array(out2);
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
  return { glb: out2, stats, parts };
}

// tools/unwrap-probe.mjs
var src = readFileSync("tools/proto.glb");
var ab = src.buffer.slice(src.byteOffset, src.byteOffset + src.byteLength);
var res = injectParametricUVs(ab);
writeFileSync("tools/proto-uv.glb", Buffer.from(res.glb));
console.log(res.parts);
for (const s of res.stats) console.log(s.part, s.verts, "u", s.uMin.toFixed(3), s.uMax.toFixed(3), "v", s.vMin.toFixed(3), s.vMax.toFixed(3));
var out = Buffer.from(res.glb);
var dv = new DataView(out.buffer, out.byteOffset, out.byteLength);
var jl = dv.getUint32(12, true);
var json = JSON.parse(out.subarray(20, 20 + jl).toString());
console.log(json.meshes.map((m) => [m.name, m.primitives[0].attributes]));
