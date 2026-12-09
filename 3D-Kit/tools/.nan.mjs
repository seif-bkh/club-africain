// tools/uv-nan.mjs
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

// tools/uv-nan.mjs
var raw = readFileSync("proof/proto-uv.glb");
var buf = raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength);
var dv = new DataView(buf);
var jl = dv.getUint32(12, true);
var json = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, jl)));
var binOff = 20 + jl + 8;
for (const [mi, mesh] of json.meshes.entries()) {
  const node = json.nodes.find((n) => n.mesh === mi);
  const ai = mesh.primitives[0].attributes.TEXCOORD_0;
  const a = json.accessors[ai];
  const b = json.bufferViews[a.bufferView];
  const base = binOff + (b.byteOffset || 0) + (a.byteOffset || 0);
  const uvs = new Float32Array(buf, base, a.count * 2);
  let nan = 0, oob = 0, mn = 1e9, mx = -1e9;
  for (let i = 0; i < uvs.length; i++) {
    const v = uvs[i];
    if (!Number.isFinite(v)) nan++;
    else {
      mn = Math.min(mn, v);
      mx = Math.max(mx, v);
      if (v < -1e-6 || v > 1 + 1e-6) oob++;
    }
  }
  console.log(node.name, "accessor", ai, "count", a.count, "nan", nan, "oob", oob, "range", mn.toFixed(3), mx.toFixed(3), "minmax", a.min, a.max);
}
