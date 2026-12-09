/* --------------------------------------------------------------------------
 * GLB in-place post-processor: inject TEXCOORD_0 (route-A parametric UVs)
 * into the GLB that forma-3d exports, so three.js / Blender / Substance all
 * receive a ready-to-use textured garment.
 *
 * The forma-3d manifold builder emits POSITION + NORMAL only. We cannot ask it
 * for analytic UVs, and `unwrap()` would just scatter islands, so the UVs are
 * computed from the position attribute (see kitUV.ts) and appended as a fresh
 * accessor per primitive.
 * -------------------------------------------------------------------------- */

import { unwrapPart, type UnwrapStats } from "./kitUV";

const GLB_MAGIC = 0x46546c67; // "glTF"
const CHUNK_JSON = 0x4e4f534a;
const CHUNK_BIN = 0x004e4942;

interface GltfAccessor {
  bufferView?: number;
  byteOffset?: number;
  componentType: number;
  count: number;
  type: string;
  min?: number[];
  max?: number[];
}

interface GltfBufferView {
  buffer: number;
  byteOffset?: number;
  byteLength: number;
  byteStride?: number;
  target?: number;
}

interface GltfPrimitive {
  attributes: Record<string, number>;
  indices?: number;
  material?: number;
  mode?: number;
}

interface GltfJson {
  asset: { version: string; [k: string]: unknown };
  scene?: number;
  scenes?: { nodes?: number[] }[];
  nodes?: { mesh?: number; name?: string }[];
  meshes?: { name?: string; primitives: GltfPrimitive[] }[];
  accessors?: GltfAccessor[];
  bufferViews?: GltfBufferView[];
  buffers?: { byteLength: number; uri?: string }[];
  materials?: unknown[];
  [k: string]: unknown;
}

export interface GlbUvResult {
  glb: ArrayBuffer;
  stats: UnwrapStats[];
  parts: string[];
}

function readFloatAccessor(
  json: GltfJson,
  bin: Uint8Array,
  accessorIndex: number
): Float32Array {
  const acc = json.accessors![accessorIndex];
  if (acc.componentType !== 5126 || acc.type !== "VEC3") {
    throw new Error(`Unsupported POSITION accessor ${accessorIndex} (${acc.type}/${acc.componentType})`);
  }
  const bv = json.bufferViews![acc.bufferView!];
  const base = (bv.byteOffset ?? 0) + (acc.byteOffset ?? 0);
  const stride = bv.byteStride ?? 12;
  if (stride === 12) {
    const src = new Float32Array(bin.buffer, bin.byteOffset + base, acc.count * 3);
    return new Float32Array(src); // copy so later reallocation can't alias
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

/** Inject route-A UVs into every primitive of a forma-3d GLB scene. */
export function injectParametricUVs(source: ArrayBuffer): GlbUvResult {
  const dv = new DataView(source);
  if (dv.getUint32(0, true) !== GLB_MAGIC) throw new Error("Not a binary glTF file");
  const total = dv.getUint32(8, true);
  if (total > source.byteLength) throw new Error("Truncated GLB");

  let offset = 12;
  let json: GltfJson | null = null;
  let bin: Uint8Array = new Uint8Array(0);
  while (offset < total) {
    const chunkLen = dv.getUint32(offset, true);
    const chunkType = dv.getUint32(offset + 4, true);
    const body = new Uint8Array(source, offset + 8, chunkLen);
    if (chunkType === CHUNK_JSON) {
      json = JSON.parse(new TextDecoder().decode(body)) as GltfJson;
    } else if (chunkType === CHUNK_BIN) {
      bin = body;
    }
    offset += 8 + chunkLen;
  }
  if (!json) throw new Error("GLB has no JSON chunk");

  json.accessors ??= [];
  json.bufferViews ??= [];
  const stats: UnwrapStats[] = [];
  const parts: string[] = [];

  // Accumulate UV blocks first so we can size the appended binary once.
  const blocks: { name: string; uv: Float32Array; vertexCount: number }[] = [];
  const meshNodes = new Map<number, string>();
  for (const node of json.nodes ?? []) {
    if (typeof node.mesh === "number" && node.name) meshNodes.set(node.mesh, node.name);
  }

  (json.meshes ?? []).forEach((mesh, meshIndex) => {
    const name = meshNodes.get(meshIndex) ?? mesh.name ?? `mesh-${meshIndex}`;
    let meshUv: Float32Array | null = null;
    let vertexCount = 0;
    for (const prim of mesh.primitives) {
      const posIndex = prim.attributes.POSITION;
      if (posIndex === undefined) continue;
      const pos = readFloatAccessor(json!, bin, posIndex);
      if (!meshUv) {
        const res = unwrapPart(name, pos);
        meshUv = res.uv;
        vertexCount = pos.length / 3;
        stats.push(res.stats);
      }
      // Shared UV block across all primitives of this mesh.
      (prim.attributes as Record<string, number>).TEXCOORD_0 = -1; // placeholder, patched below
    }
    if (meshUv) {
      parts.push(name);
      blocks.push({ name, uv: meshUv, vertexCount });
    }
  });

  // Second pass: assign real accessor indices.
  let nextAccessor = json.accessors.length;
  let nextView = json.bufferViews.length;
  let cursor = bin.byteLength;
  const uvAccessorStart = nextAccessor;
  const pendingUv = new Map<string, number>();

  for (const block of blocks) {
    // 4-byte alignment before the UV block (float32).
    const pad = (4 - (cursor % 4)) % 4;
    cursor += pad;
    json.bufferViews.push({
      buffer: 0,
      byteOffset: cursor,
      byteLength: block.uv.byteLength,
      target: 34962, // ARRAY_BUFFER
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
      max: [uMax, vMax],
    });
    pendingUv.set(block.name, nextAccessor++);
    const padBytes = pad;
    cursor += block.uv.byteLength;
    (block as unknown as { padBefore: number }).padBefore = padBytes;
  }

  // Patch the placeholder TEXCOORD_0 references.
  (json.meshes ?? []).forEach((mesh, meshIndex) => {
    const name = meshNodes.get(meshIndex) ?? mesh.name ?? `mesh-${meshIndex}`;
    const idx = pendingUv.get(name);
    if (idx === undefined) return;
    for (const prim of mesh.primitives) {
      if (prim.attributes.POSITION !== undefined) prim.attributes.TEXCOORD_0 = idx;
    }
  });

  void uvAccessorStart;

  const newBinLength = cursor;
  const paddedBinLength = newBinLength + ((4 - (newBinLength % 4)) % 4);
  const newBin = new Uint8Array(paddedBinLength);
  newBin.set(bin, 0);
  cursor = bin.byteLength;
  for (const block of blocks) {
    const pad = (block as unknown as { padBefore: number }).padBefore;
    cursor += pad;
    newBin.set(new Uint8Array(block.uv.buffer, block.uv.byteOffset, block.uv.byteLength), cursor);
    cursor += block.uv.byteLength;
  }

  json.buffers ??= [{ byteLength: 0 }];
  json.buffers[0] = { ...json.buffers[0], byteLength: paddedBinLength };
  delete (json.buffers[0] as { uri?: string }).uri;

  // Serialise: JSON chunk padded with spaces, BIN chunk padded with zeros.
  let jsonBytes = new TextEncoder().encode(JSON.stringify(json));
  const jsonPad = (4 - (jsonBytes.length % 4)) % 4;
  if (jsonPad) {
    const padded = new Uint8Array(jsonBytes.length + jsonPad);
    padded.set(jsonBytes);
    padded.fill(0x20, jsonBytes.length);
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
