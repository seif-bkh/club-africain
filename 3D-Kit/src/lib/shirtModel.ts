import { loadForma, type FormaEngine, type FormaExportFormat, type FormaInvariants } from "forma-3d";
import wasmUrl from "forma-3d/wasm?url";
import type { KitParams } from "../data/kitStandard";
import { buildShirtScript } from "./formaScript";

let enginePromise: Promise<FormaEngine> | null = null;

function getEngine(): Promise<FormaEngine> {
  if (!enginePromise) enginePromise = loadForma(wasmUrl);
  return enginePromise;
}

export interface ShirtBuild {
  glb: Uint8Array;
  script: string;
  elapsedMs: number;
  parts: Record<string, FormaInvariants>;
  totalVerts: number;
  totalTris: number;
  allWatertight: boolean;
}

/** Evaluates the parametric kit script in forma-3d (strict manifold mode) and exports GLB + invariants. */
export async function buildShirt(p: KitParams): Promise<ShirtBuild> {
  const t0 = performance.now();
  const eng = await getEngine();
  const script = buildShirtScript(p);
  const session = eng.createSession();
  try {
    const obs = session.eval(script, { strict: true, unit: "cm" });
    if (!obs.ok) throw new Error(obs.text || "Forma evaluation failed");
    const glb = session.exportSceneBytes("glb").slice();
    const parts = obs.parts ?? {};
    let totalVerts = 0;
    let totalTris = 0;
    let allWatertight = true;
    for (const inv of Object.values(parts)) {
      totalVerts += inv.verts;
      totalTris += inv.tris;
      if (!inv.watertight || inv.non_manifold_edges !== 0 || inv.boundary_edges !== 0) {
        allWatertight = false;
      }
    }
    return {
      glb,
      script,
      elapsedMs: performance.now() - t0,
      parts,
      totalVerts,
      totalTris,
      allWatertight,
    };
  } finally {
    session.free();
  }
}

/** Exports the current Forma-Pipe kit scene to `.glb`, `.stl`, `.3mf`, or `.obj` for 3D printing / CAD. */
export async function exportKitFormat(script: string, format: FormaExportFormat): Promise<Uint8Array> {
  const eng = await getEngine();
  const session = eng.createSession();
  try {
    const obs = session.eval(script, { strict: true, unit: "cm" });
    if (!obs.ok) throw new Error(obs.text || "Forma evaluation failed");
    return session.exportSceneBytes(format).slice();
  } finally {
    session.free();
  }
}
