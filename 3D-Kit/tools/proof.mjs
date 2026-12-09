/* --------------------------------------------------------------------------
 * Offline proof renderer (node, dev-only).
 *
 * Pipeline — identical to the browser bake, minus WebGL:
 *   1. render the three approved flat-lays to standalone SVG  (render-flatlay)
 *   2. rasterise them with resvg and composite the atlas islands from
 *      `src/lib/kitUV.ts` (single source of truth for crop + rect)
 *   3. inject route-A UVs into the forma-3d GLB (src/lib/glbUV.ts)
 *   4. software-rasterise front / back / left / right / iso views
 *
 *   node tools/proof.mjs [home|away|third]
 * -------------------------------------------------------------------------- */

import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import { PNG } from "pngjs";
import { ATLAS_ISLANDS, ISLAND_ORDER } from "../src/lib/kitUV.ts";
import { injectParametricUVs } from "../src/lib/glbUV.ts";

const ROOT = process.cwd();
const OUT = join(ROOT, "proof");
const KITS = ["home", "away", "third"];

/* ------------------------------ flat-lays -------------------------------- */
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
      "--log-level=warning",
    ],
    { cwd: ROOT, stdio: "inherit" }
  );
  execFileSync(process.execPath, ["tools/.flatlay.cjs"], { cwd: ROOT, stdio: "inherit" });
}

function decodeSvg(path, width) {
  const resvg = new Resvg(readFileSync(path, "utf8"), { fitTo: { mode: "width", value: width } });
  return PNG.sync.read(resvg.render().asPng());
}

/* -------------------------------- atlas ---------------------------------- */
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
    h: Math.round(rect.h * size),
  };
  const scale = Math.min(px.w / sw, px.h / sh);
  const dw = Math.round(sw * scale);
  const dh = Math.round(sh * scale);
  const dx = px.x + Math.round((px.w - dw) / 2);
  const dy = px.y + Math.round((px.h - dh) / 2);
  for (let y = 0; y < dh; y++) {
    for (let x = 0; x < dw; x++) {
      const sxi = Math.min(sprite.width - 1, Math.round(sx + (x / dw) * sw));
      const syi = Math.min(sprite.height - 1, Math.round(sy + (y / dh) * sh));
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
    back: decodeSvg(join(OUT, `sprite-${kit}-back.svg`), Math.round(600 * (size / 1024))),
  };
  for (const island of ISLAND_ORDER) blitIsland(atlas, sprites[island.side], island, size);
  return atlas;
}

/* --------------------------------- glb ----------------------------------- */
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
        out[i] =
          a.componentType === 5125
            ? d.getUint32(base + i * 4, true)
            : a.componentType === 5123
              ? d.getUint16(base + i * 2, true)
              : d.getUint8(base + i);
      }
      return out;
    };
    parts.push({
      name: node?.name ?? mesh.name ?? `mesh-${mi}`,
      pos: readVec(prim.attributes.POSITION, 3),
      nor: readVec(prim.attributes.NORMAL, 3),
      uv: readVec(prim.attributes.TEXCOORD_0, 2),
      idx: readIdx(prim.indices),
    });
  }
  return parts;
}

/* ------------------------------ rasteriser -------------------------------- */
const VIEWS = {
  front: [0, 0, 1],
  back: [0, 0, -1],
  left: [-1, 0, 0],
  right: [1, 0, 0],
  iso: [0.6, 0.24, 0.76],
};

const norm = (v) => {
  const L = Math.hypot(...v) || 1;
  return v.map((c) => c / L);
};
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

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
        dot([part.pos[c * 3], part.pos[c * 3 + 1], part.pos[c * 3 + 2]], eye),
      ];
      const U = [part.uv[a * 2], part.uv[b * 2], part.uv[c * 2]];
      const V = [part.uv[a * 2 + 1], part.uv[b * 2 + 1], part.uv[c * 2 + 1]];
      const N = [a, b, c].map((k) => [
        part.nor[k * 3],
        part.nor[k * 3 + 1],
        part.nor[k * 3 + 2],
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
            w0 * N[0][2] + w1 * N[1][2] + w2 * N[2][2],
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

/* --------------------------------- main ---------------------------------- */
const SIZE = Number(process.env.ATLAS_SIZE ?? 2048);
mkdirSync(OUT, { recursive: true });
renderFlatLays();

const glbPath = join(ROOT, "tools/proto.glb");
if (!process.env.SKIP_BUILD) {
  execFileSync(
    join(ROOT, "node_modules/.bin/forma"),
    ["eval", "--scene", "--unit", "cm", "--out", glbPath, join(ROOT, "tools/proto.fp")],
    { cwd: ROOT, stdio: "inherit" }
  );
}
const raw = readFileSync(glbPath);
const injected = injectParametricUVs(
  raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength)
);

for (const kit of process.argv[2] ? [process.argv[2]] : KITS) {
  const atlas = process.env.ATLAS_CHECKER ? checkerAtlas(SIZE) : buildAtlas(kit, SIZE);
  writeFileSync(join(OUT, `${kit}-atlas.png`), PNG.sync.write(atlas));
  const parts = readGlbParts(Buffer.from(injected.glb));
  const views = ["front", "back", "left", "iso"].map((v) => renderView(parts, atlas, v, 640));
  writeFileSync(join(OUT, `${kit}-proof.png`), PNG.sync.write(tile(views, 640)));
  console.log(`proof/${kit}-proof.png  atlas ${SIZE}²  parts ${parts.map((p) => p.name).join(" ")}`);
}
writeFileSync(join(OUT, "proto-uv.glb"), Buffer.from(injected.glb));
void ATLAS_ISLANDS;
