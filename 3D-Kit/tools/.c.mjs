// tools/uv-check.mjs
import { readFileSync } from "node:fs";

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
var dot3 = (a2, b) => a2[0] * b[0] + a2[1] * b[1] + a2[2] * b[2];
var norm3 = (a2) => {
  const L = Math.hypot(a2[0], a2[1], a2[2]) || 1;
  return [a2[0] / L, a2[1] / L, a2[2] / L];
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
function unwrapTorso(pos2, out) {
  const n = pos2.length / 3;
  let aMax = 1e-6;
  let yMax = 0;
  for (let i = 0; i < n; i++) {
    const ax = Math.abs(pos2[i * 3]);
    if (ax > aMax) aMax = ax;
    if (pos2[i * 3 + 1] > yMax) yMax = pos2[i * 3 + 1];
  }
  const zScale = yMax / 71.56;
  for (let i = 0; i < n; i++) {
    const x = pos2[i * 3];
    const y = pos2[i * 3 + 1];
    const z = pos2[i * 3 + 2];
    const a2 = Math.atan2(x, z);
    const isFront = Math.abs(a2) <= Math.PI / 2;
    const frac = Math.min(1, Math.abs(x) / aMax);
    const sign = x >= 0 ? 1 : -1;
    const u = isFront ? 0.5 + 0.5 * frac * sign : 0.5 - 0.5 * frac * sign;
    const island = isFront ? ATLAS_ISLANDS.torsoFront : ATLAS_ISLANDS.torsoBack;
    const crop = island.crop;
    const yFlat = piecewiseLinear(isFront ? FRONT_ROWS : BACK_ROWS, y / zScale);
    const v = 1 - (yFlat - crop.y0) / (crop.y1 - crop.y0);
    const [tu, tv] = islandUV(island.rect, clamp01(u), clamp01(v));
    out[i * 2] = tu;
    out[i * 2 + 1] = tv;
  }
}
function unwrapSleeve(pos2, out, side) {
  const n = pos2.length / 3;
  const pts = [];
  const centroid = [0, 0, 0];
  for (let i = 0; i < n; i++) {
    const p = [pos2[i * 3], pos2[i * 3 + 1], pos2[i * 3 + 2]];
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
function unwrapRing(pos2, out, island, buckets = 72) {
  const n = pos2.length / 3;
  const lo = new Float32Array(buckets).fill(Infinity);
  const hi = new Float32Array(buckets).fill(-Infinity);
  const ang = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const a2 = Math.atan2(pos2[i * 3], pos2[i * 3 + 2]);
    ang[i] = a2;
    const b = Math.min(buckets - 1, Math.floor((a2 + Math.PI) / (2 * Math.PI) * buckets));
    const y = pos2[i * 3 + 1];
    if (y < lo[b]) lo[b] = y;
    if (y > hi[b]) hi[b] = y;
  }
  for (let b = 0; b < buckets; b++) {
    if (!isFinite(lo[b])) lo[b] = 0;
    if (!isFinite(hi[b])) hi[b] = 0;
  }
  for (let i = 0; i < n; i++) {
    const a2 = ang[i];
    const b = Math.min(buckets - 1, Math.floor((a2 + Math.PI) / (2 * Math.PI) * buckets));
    const y = pos2[i * 3 + 1];
    const span = Math.max(1e-4, hi[b] - lo[b]);
    const w = clamp01((y - lo[b]) / span);
    const u = clamp01(0.5 + a2 / (2 * Math.PI));
    const [tu, tv] = islandUV(island.rect, u, w);
    out[i * 2] = tu;
    out[i * 2 + 1] = tv;
  }
}
function unwrapPart(name, pos2) {
  const uv2 = new Float32Array(pos2.length / 3 * 2);
  if (name.includes("sleeve")) {
    unwrapSleeve(pos2, uv2, name.includes("_l") ? "L" : "R");
  } else if (name.includes("collar")) {
    unwrapRing(pos2, uv2, ATLAS_ISLANDS.collar, 72);
  } else if (name.includes("tape")) {
    unwrapRing(pos2, uv2, ATLAS_ISLANDS.tape, 48);
  } else {
    unwrapTorso(pos2, uv2);
  }
  let uMin = Infinity;
  let uMax = -Infinity;
  let vMin = Infinity;
  let vMax = -Infinity;
  for (let i = 0; i < uv2.length; i += 2) {
    if (uv2[i] < uMin) uMin = uv2[i];
    if (uv2[i] > uMax) uMax = uv2[i];
    if (uv2[i + 1] < vMin) vMin = uv2[i + 1];
    if (uv2[i + 1] > vMax) vMax = uv2[i + 1];
  }
  return { uv: uv2, stats: { part: name, verts: uv2.length / 2, uMin, uMax, vMin, vMax } };
}

// tools/uv-check.mjs
var buf = readFileSync("tools/proto.glb");
var dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
var jl = dv.getUint32(12, true);
var json = JSON.parse(buf.subarray(20, 20 + jl).toString());
var binOff = 20 + jl + 8;
var mesh = json.meshes.find((m) => m.name === "torso");
var ai = mesh.primitives[0].attributes.POSITION;
var a = json.accessors[ai];
var bv = json.bufferViews[a.bufferView];
var pos = new Float32Array(buf.buffer, buf.byteOffset + binOff + (bv.byteOffset || 0) + (a.byteOffset || 0), a.count * 3);
var { uv } = unwrapPart("torso", new Float32Array(pos));
var rows = [];
for (let i = 0; i < pos.length / 3; i++) rows.push({ x: pos[i * 3] / 0.01, y: pos[i * 3 + 1] / 0.01, z: pos[i * 3 + 2] / 0.01, u: uv[i * 2], v: uv[i * 2 + 1] });
var front = rows.filter((r) => r.z > 4 && Math.abs(r.x) < 2);
front.sort((p, q) => p.y - q.y);
console.log("front-centre column, low\u2192high:");
for (const r of front.filter((_, i) => i % Math.ceil(front.length / 12) === 0)) console.log(`y=${r.y.toFixed(1)} v=${r.v.toFixed(3)} u=${r.u.toFixed(3)}`);
var hem = rows.filter((r) => r.y < 1.5);
console.log("hem v range", Math.min(...hem.map((r) => r.v)).toFixed(3), Math.max(...hem.map((r) => r.v)).toFixed(3));
var top = rows.filter((r) => r.y > 70);
console.log("rim v range", Math.min(...top.map((r) => r.v)).toFixed(3), Math.max(...top.map((r) => r.v)).toFixed(3));
