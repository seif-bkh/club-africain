// tools/uv-dump.mjs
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

// tools/uv-dump.mjs
var buf = readFileSync("tools/proto.glb");
var dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
var jl = dv.getUint32(12, true);
var json = JSON.parse(buf.subarray(20, 20 + jl).toString());
var binOff = 20 + jl + 8;
var mesh = json.meshes.find((m) => m.name === "torso");
var ai = mesh.primitives[0].attributes.POSITION;
var a = json.accessors[ai];
var bv = json.bufferViews[a.bufferView];
console.log("accessor", a, "bv", bv);
var pos = new Float32Array(buf.buffer, buf.byteOffset + binOff + (bv.byteOffset || 0) + (a.byteOffset || 0), a.count * 3);
var inv = 1 / 0.01;
console.log("first 6 pos", Array.from(pos.slice(0, 18)).map((v) => v.toFixed(4)));
var row = [];
for (let i = 0; i < pos.length / 3; i++) row.push([pos[i * 3] * inv, pos[i * 3 + 1] * inv, pos[i * 3 + 2] * inv]);
var at = (z, x) => row.find((r) => Math.abs(r[2] - z) < 0.05 && Math.abs(r[0] - x) < 0.4);
console.log("x=0 z=60", at(60, 0), "x=0 z=30 front y<0:", row.find((r) => Math.abs(r[2] - 30) < 0.2 && Math.abs(r[0]) < 0.2 && r[1] < 0));
var xs = row.map((r) => r[0]);
console.log("x range", Math.min(...xs).toFixed(1), Math.max(...xs).toFixed(1));
var ys = row.map((r) => r[1]);
console.log("y range", Math.min(...ys).toFixed(1), Math.max(...ys).toFixed(1));
var zs = row.map((r) => r[2]);
console.log("z range", Math.min(...zs).toFixed(1), Math.max(...zs).toFixed(1));
