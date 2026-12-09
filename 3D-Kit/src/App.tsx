import { useEffect, useMemo, useState } from "react";
import type { FormaExportFormat, FormaInvariants } from "forma-3d";
import ShirtViewer, { type CameraView, type ViewerMode } from "./components/ShirtViewer";
import FlatPattern from "./components/FlatPattern";
import StandardPanel from "./components/StandardPanel";
import {
  buildParams,
  DEFAULT_OVERRIDES,
  FIT_PRESETS,
  type Overrides,
} from "./data/kitStandard";
import { buildShirt, exportKitFormat } from "./lib/shirtModel";
import SpritePool from "./components/SpritePool";
import { injectParametricUVs } from "./lib/glbUV";
import { bakedKit, type KitTextureSet } from "./lib/kitTextures";
import { KITS_2627, type KitId } from "./clubafricain/lib/kits";

type Status = "building" | "ready" | "error";

const ORBIT_VIEWS: { id: CameraView; label: string }[] = [
  { id: "front", label: "Front" },
  { id: "back", label: "Back" },
  { id: "iso", label: "3/4" },
  { id: "side", label: "Side" },
  { id: "collar", label: "Collar" },
];

export default function App() {
  const [ov, setOv] = useState<Overrides>(DEFAULT_OVERRIDES);
  const [mode, setMode] = useState<ViewerMode>("multiview");
  const [view, setView] = useState<CameraView>("iso");
  const [spin, setSpin] = useState(false);
  const [wireframe, setWireframe] = useState(false);

  const [glb, setGlb] = useState<ArrayBuffer | null>(null);
  const [parts, setParts] = useState<Record<string, FormaInvariants>>({});
  const [totalVerts, setTotalVerts] = useState(0);
  const [totalTris, setTotalTris] = useState(0);
  const [allWatertight, setAllWatertight] = useState(true);
  const [status, setStatus] = useState<Status>("building");
  const [error, setError] = useState("");
  const [script, setScript] = useState("");
  const [elapsed, setElapsed] = useState(0);
  const [exporting, setExporting] = useState<string | null>(null);

  // ---- 2D -> 3D dressing ------------------------------------------------
  const [kitId, setKitId] = useState<KitId>("home");
  const [textured, setTextured] = useState(true);
  const [poolReady, setPoolReady] = useState(false);
  const [kitTex, setKitTex] = useState<KitTextureSet | null>(null);
  const [uvStats, setUvStats] = useState<{ parts: number; verts: number } | null>(null);
  const [dressingMsg, setDressingMsg] = useState("");

  const params = useMemo(() => buildParams(ov), [ov]);
  const paramKey = JSON.stringify(params);

  // Rebuild watertight 3D manifold mesh via forma-3d WASM whenever parameters change
  useEffect(() => {
    let alive = true;
    setStatus("building");
    const timer = window.setTimeout(async () => {
      try {
        const res = await buildShirt(JSON.parse(paramKey));
        if (!alive) return;
        const buf = res.glb.buffer.slice(
          res.glb.byteOffset,
          res.glb.byteOffset + res.glb.byteLength
        ) as ArrayBuffer;
        setGlb(buf);
        setParts(res.parts);
        setTotalVerts(res.totalVerts);
        setTotalTris(res.totalTris);
        setAllWatertight(res.allWatertight);
        setScript(res.script);
        setElapsed(res.elapsedMs);
        setError("");
        setStatus("ready");
      } catch (e) {
        if (!alive) return;
        setError(e instanceof Error ? e.message : String(e));
        setStatus("error");
      }
    }, 120);
    return () => {
      alive = false;
      window.clearTimeout(timer);
    };
  }, [paramKey]);

  /**
   * Route A dressing: the forma shell ships POSITION + NORMAL only, so we write
   * analytic TEXCOORD_0 (kitUV.ts) into a copy of the GLB and hand that to the
   * viewer. The pristine buffer stays in state so the untextured clay preview and
   * the STL / 3MF / OBJ exports are untouched.
   */
  const [uvGlb, setUvGlb] = useState<ArrayBuffer | null>(null);
  useEffect(() => {
    if (!glb) {
      setUvGlb(null);
      setUvStats(null);
      return;
    }
    try {
      const { glb: out, stats, parts } = injectParametricUVs(glb);
      setUvGlb(out);
      setUvStats({
        parts: parts.length,
        verts: stats.reduce((n, s) => n + s.verts, 0),
      });
    } catch (e) {
      console.error("UV injection failed", e);
      setUvGlb(glb);
      setUvStats(null);
    }
  }, [glb]);

  // Bake the active kit once the hidden sprite pool has committed.
  useEffect(() => {
    if (!poolReady) return;
    let alive = true;
    setDressingMsg("baking atlas…");
    bakedKit(kitId, 2048)
      .then((set) => {
        if (!alive) return;
        setKitTex(set);
        setDressingMsg(
          `atlas ${set.stats.size}² · ${set.stats.islands} islands · ${Math.round(set.stats.ms)} ms`
        );
      })
      .catch((e) => {
        if (!alive) return;
        console.error(e);
        setKitTex(null);
        setDressingMsg("bake failed — showing clay preview");
      });
    return () => {
      alive = false;
    };
  }, [kitId, poolReady]);

  const shownGlb = textured ? uvGlb ?? glb : glb;
  const shownTex = textured ? kitTex : null;

  const setNum = (k: keyof Overrides) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setOv((prev) => ({ ...prev, [k]: Number(e.target.value) }));

  async function handleExport(fmt: FormaExportFormat) {
    if (!script || exporting) return;
    setExporting(fmt);
    try {
      const bytes = await exportKitFormat(script, fmt);
      const copy = new Uint8Array(bytes.byteLength);
      copy.set(bytes);
      const blob = new Blob([copy], { type: "application/octet-stream" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `football-kit-prototype-M.${fmt}`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error("Export failed:", e);
    } finally {
      setExporting(null);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header Bar */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-3.5">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="rounded-md bg-slate-900 px-2 py-0.5 font-mono text-[11px] font-bold tracking-wider text-white">
                FORMA-3D
              </span>
              <h1 className="text-lg font-semibold tracking-tight text-slate-900">
                Football Kit 3D Prototype & Mathematical Deduction Lab
              </h1>
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              Pure-Rust/WASM watertight polyhedral modeling engine · Stage 1: Standard Adult M White Raglan Prototype
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Live Manifold Status Badge */}
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-medium ${
                status === "ready"
                  ? "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200"
                  : status === "error"
                    ? "bg-rose-50 text-rose-700 ring-1 ring-rose-200"
                    : "bg-amber-50 text-amber-800 ring-1 ring-amber-200"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  status === "ready"
                    ? "bg-emerald-500"
                    : status === "error"
                      ? "bg-rose-500"
                      : "animate-pulse bg-amber-500"
                }`}
              />
              {status === "ready"
                ? `${allWatertight ? "WT=ok NM=0" : "Check"} · ${(totalTris / 1000).toFixed(1)}k tris · ${elapsed.toFixed(0)} ms`
                : status === "error"
                  ? "Manifold Error"
                  : "Evaluating Forma-Pipe..."}
            </span>

            {/* Direct CAD / 3D Print Exports */}
            <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1">
              {(["stl", "glb", "3mf", "obj"] as FormaExportFormat[]).map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  disabled={status !== "ready" || exporting !== null}
                  onClick={() => handleExport(fmt)}
                  className="rounded px-2 py-1 font-mono text-[11px] font-semibold uppercase text-slate-700 transition hover:bg-white hover:text-indigo-600 hover:shadow-2xs disabled:opacity-40"
                  title={`Download watertight .${fmt.toUpperCase()} from forma-3d`}
                >
                  {exporting === fmt ? "..." : `.${fmt}`}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-5 py-6">
        {/* HERO SECTION: FULL-WIDTH MULTI-VIEW PROTOTYPE STUDIO SHEET */}
        <section className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm">
          {/* Viewer Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex rounded-lg bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setMode("multiview")}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                    mode === "multiview"
                      ? "bg-slate-900 text-white shadow-2xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Multi-View Prototype (4-Up)
                </button>
                <button
                  type="button"
                  onClick={() => setMode("orbit")}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                    mode === "orbit"
                      ? "bg-slate-900 text-white shadow-2xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Interactive 3D Orbit
                </button>
              </div>

              {mode === "orbit" && (
                <div className="flex rounded-lg bg-slate-100 p-1">
                  {ORBIT_VIEWS.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setView(v.id)}
                      className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                        view === v.id
                          ? "bg-white text-slate-900 shadow-2xs"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Kit switcher — one baked atlas per design */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                Kit
              </span>
              <div className="flex rounded-lg bg-slate-100 p-1">
                {KITS_2627.map((k) => (
                  <button
                    key={k.id}
                    type="button"
                    onClick={() => setKitId(k.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                      kitId === k.id
                        ? "bg-slate-900 text-white shadow-2xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {k.id === "home" ? "Home" : k.id === "away" ? "Away" : "Third"}
                  </button>
                ))}
              </div>
              <label className="flex cursor-pointer items-center gap-1.5 text-xs font-medium text-slate-600">
                <input
                  type="checkbox"
                  checked={textured}
                  onChange={(e) => setTextured(e.target.checked)}
                  className="accent-slate-900"
                />
                Club Africain artwork
              </label>
              <span className="font-mono text-[10px] text-slate-400">
                {uvStats ? `UV ${uvStats.parts} parts · ${uvStats.verts.toLocaleString()} verts` : "UV —"}
                {textured && dressingMsg ? ` · ${dressingMsg}` : ""}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
              {mode === "multiview" && (
                <span className="hidden text-slate-400 lg:inline">
                  Click any view below to inspect in 3D Orbit
                </span>
              )}
              {mode === "orbit" && (
                <label className="flex cursor-pointer items-center gap-1.5 font-medium">
                  <input
                    type="checkbox"
                    checked={spin}
                    onChange={(e) => setSpin(e.target.checked)}
                    className="accent-slate-900"
                  />
                  Turntable
                </label>
              )}
              <label className="flex cursor-pointer items-center gap-1.5 font-medium">
                <input
                  type="checkbox"
                  checked={wireframe}
                  onChange={(e) => setWireframe(e.target.checked)}
                  className="accent-slate-900"
                />
                Quad Topology ({totalVerts.toLocaleString()} verts)
              </label>
            </div>
          </div>

          {/* 3D Canvas */}
          <div className="relative h-[470px] w-full sm:h-[520px]">
            <ShirtViewer
              glb={shownGlb}
              mode={mode}
              view={view}
              autoRotate={spin}
              wireframe={wireframe}
              textures={shownTex}
              onSelectPanel={(selected) => {
                setView(selected);
                setMode("orbit");
              }}
            />

            {status === "error" && (
              <div className="absolute inset-0 flex items-center justify-center bg-white/85 p-6 text-center">
                <div className="max-w-lg rounded-xl border border-rose-200 bg-rose-50 p-4 font-mono text-xs text-rose-700">
                  {error}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* WORKBENCH GRID: PARAMETRIC CONTROLS + 2D UV PATTERN (LEFT) & MATHEMATICAL DEDUCTIONS (RIGHT) */}
        <div className="grid gap-6 lg:grid-cols-[1fr_1.08fr]">
          {/* Left Column: Fit Presets, Parametric Sliders & 5-Piece 2D UV Pattern */}
          <div className="space-y-6">
            {/* Parametric Fit & Geometry Controls */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Parametric Garment Controls (Live Forma-3D Rebuild)
                </h2>
                <button
                  type="button"
                  onClick={() => setOv(DEFAULT_OVERRIDES)}
                  className="rounded-md px-2.5 py-1 text-xs font-semibold text-indigo-600 transition hover:bg-indigo-50"
                >
                  Reset to Prototype
                </button>
              </div>

              {/* Fit Presets */}
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {FIT_PRESETS.map((preset) => {
                  const active =
                    Math.abs(ov.flatChest - preset.overrides.flatChest) < 0.05 &&
                    Math.abs(ov.waistTaper - preset.overrides.waistTaper) < 0.05 &&
                    Math.abs(ov.drapeIntensity - preset.overrides.drapeIntensity) < 0.05;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setOv(preset.overrides)}
                      className={`rounded-xl border p-2.5 text-left transition ${
                        active
                          ? "border-slate-900 bg-slate-900 text-white"
                          : "border-slate-200 bg-slate-50/70 text-slate-800 hover:border-slate-300 hover:bg-white"
                      }`}
                    >
                      <div className="text-xs font-semibold">{preset.label}</div>
                      <div className={`mt-0.5 text-[10px] ${active ? "text-slate-300" : "text-slate-500"}`}>
                        {preset.sub}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Sliders */}
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <ParamSlider
                  label="Flat Pit-to-Pit (W_flat)"
                  value={ov.flatChest}
                  min={46.5}
                  max={54.5}
                  step={0.2}
                  onChange={setNum("flatChest")}
                  readout={`${params.flatChest.toFixed(1)} cm -> ${(2 * params.aChest).toFixed(1)} 3D`}
                />
                <ParamSlider
                  label="Athletic Waist Taper"
                  value={ov.waistTaper}
                  min={0.0}
                  max={7.0}
                  step={0.2}
                  onChange={setNum("waistTaper")}
                  readout={`-${ov.waistTaper.toFixed(1)} cm (${(2 * params.aWaist).toFixed(1)} 3D)`}
                />
                <ParamSlider
                  label="Total Height (Back Drop-Tail)"
                  value={ov.bodyLength}
                  min={69.0}
                  max={77.0}
                  step={0.5}
                  onChange={setNum("bodyLength")}
                  readout={`${params.totalHeight.toFixed(1)} cm`}
                />
                <ParamSlider
                  label="Clavicle Shoulder Slope"
                  value={ov.shoulderSlope}
                  min={16.5}
                  max={25.5}
                  step={0.2}
                  onChange={setNum("shoulderSlope")}
                  readout={`${params.shoulderSlopeDeg.toFixed(1)} deg`}
                />
                <ParamSlider
                  label="Sleeve Hang Angle (alpha)"
                  value={ov.sleeveAbduct}
                  min={13.0}
                  max={26.0}
                  step={0.2}
                  onChange={setNum("sleeveAbduct")}
                  readout={`${params.sleeveAbductDeg.toFixed(1)} deg (${(90 - params.sleeveAbductDeg).toFixed(1)} deg)`}
                />
                <ParamSlider
                  label="Catenary Drape Flutes"
                  value={ov.drapeIntensity}
                  min={0.0}
                  max={1.45}
                  step={0.05}
                  onChange={setNum("drapeIntensity")}
                  readout={`${(ov.drapeIntensity * 100).toFixed(0)}%`}
                />
              </div>
            </section>

            {/* 5-Piece 2D Raglan Pattern & UV Atlas */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Unfolded 5-Piece Raglan 2D Pattern & UV Zones
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Isometric flat template synchronized with the 3D shell—ready for Step 2 2D/UV kit textures.
                  </p>
                </div>
                <span className="font-mono text-[11px] text-slate-400">1 grid = 5 cm</span>
              </div>
              <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-2.5">
                <FlatPattern p={params} />
              </div>
            </section>
          </div>

          {/* Right Column: Mathematical Deductions, Size Standard & Forma-3D Diagnostics */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
            <StandardPanel p={params} parts={parts} script={script} />
          </section>
        </div>
      </main>

      {/* Off-screen SVG pool: the single source of truth for the bake */}
      <SpritePool onReady={() => setPoolReady(true)} />
    </div>
  );
}

function ParamSlider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  readout,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  readout: string;
}) {
  return (
    <label className="block">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-slate-700">{label}</span>
        <span className="font-mono font-semibold text-slate-900">{readout}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={onChange}
        className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-slate-900"
      />
    </label>
  );
}
