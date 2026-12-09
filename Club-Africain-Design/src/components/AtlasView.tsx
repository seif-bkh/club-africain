import { useCallback, useEffect, useRef, useState } from "react";
import { Eye, Grid2X2, LayoutGrid, Loader2, Package, Sparkles } from "lucide-react";
import { JerseyFlatLay, type JerseyLayerFlags, type JerseyPatternParams } from "./JerseyFlatLay";
import { KITS_2627, type KitColorOverrides, type KitId } from "../lib/kits";
import {
  bakeAtlas,
  checkerboardCanvas,
  deriveNormalMap,
  deriveRoughnessMap,
  fitPiece,
  piecesLayoutFor,
  SIX_PANEL_LAYOUT,
  type AtlasKind,
  type AtlasPieceDef,
  type BakeResult,
  type PiecePlacement,
} from "../lib/atlasLayout";
import { downloadBlob, downloadTextFile } from "../lib/colorMath";
import type { RearEdition } from "../lib/matchBackMath";
import { RearEditionSelect } from "./RearEditionSelect";

interface Props {
  colorsByKit: Record<KitId, KitColorOverrides>;
  layers: JerseyLayerFlags;
  params: JerseyPatternParams;
  onNotify: (msg: string) => void;
}

const RESOLUTIONS = [1024, 2048, 4096] as const;
type MapChannel = "color" | "guide" | "normal" | "rough";

function canvasToPng(canvas: HTMLCanvasElement, filename: string): Promise<void> {
  return new Promise((resolve) =>
    canvas.toBlob((b) => {
      if (b) downloadBlob(b, filename);
      resolve();
    }, "image/png")
  );
}

export function AtlasView({ colorsByKit, layers, params, onNotify }: Props) {
  const [mode, setMode] = useState<AtlasKind>("six");
  const [kitId, setKitId] = useState<KitId>("home");
  const [rearEdition, setRearEdition] = useState<RearEdition>("match");
  const [res, setRes] = useState<number>(2048);
  const [channel, setChannel] = useState<MapChannel>("color");
  const [showUvOverlay, setShowUvOverlay] = useState(true);
  const [baking, setBaking] = useState(false);
  const [channelDataUrl, setChannelDataUrl] = useState<string | null>(null);
  const [bakeMeta, setBakeMeta] = useState<BakeResult | null>(null);
  const [selectedKey, setSelectedKey] = useState<string>(SIX_PANEL_LAYOUT[0].key);
  const poolRef = useRef<HTMLDivElement>(null!);

  const pieces: readonly AtlasPieceDef[] = mode === "six" ? SIX_PANEL_LAYOUT : piecesLayoutFor(kitId);
  const selected = pieces.find((p) => p.key === selectedKey) ?? pieces[0];
  const activeKit = KITS_2627.find((k) => k.id === kitId)!;

  useEffect(() => {
    if (!pieces.some((p) => p.key === selectedKey)) setSelectedKey(pieces[0].key);
  }, [pieces, selectedKey]);

  const resolveSvg = useCallback((key: string): SVGSVGElement | null => {
    const host = poolRef.current?.querySelector(`[data-atlas-key="${key}"]`);
    return host?.querySelector("svg") ?? null;
  }, []);

  const handleBake = useCallback(
    async (download: "color" | "guide" | "normal" | "rough" | "none", targetChannel?: MapChannel) => {
      if (baking) return;
      setBaking(true);
      try {
        const result = await bakeAtlas(pieces, resolveSvg, res);
        setBakeMeta(result);
        const ch = targetChannel ?? channel;
        if (ch === "guide") {
          setChannelDataUrl(result.guide.toDataURL("image/png"));
        } else if (ch === "normal") {
          setChannelDataUrl(deriveNormalMap(result.color, 1.6).toDataURL("image/png"));
        } else if (ch === "rough") {
          setChannelDataUrl(deriveRoughnessMap(result.color).toDataURL("image/png"));
        } else {
          setChannelDataUrl(result.color.toDataURL("image/png"));
        }

        const stem = mode === "six" ? "all-kits" : `${kitId}-pieces`;
        if (download === "color") {
          await canvasToPng(result.color, `club-africain-26-27-atlas-${stem}-${res}px.png`);
          onNotify(`Baked ${res}px ${mode === "six" ? "6-panel" : `${kitId} pieces`} color atlas (.png)`);
        } else if (download === "guide") {
          await canvasToPng(result.guide, `club-africain-26-27-atlas-${stem}-${res}px-UV-GUIDE.png`);
          onNotify("Baked UV layout guide (.png)");
        } else if (download === "normal") {
          await canvasToPng(
            deriveNormalMap(result.color, 1.6),
            `club-africain-26-27-atlas-${stem}-${res}px-NORMAL.png`
          );
          onNotify("Derived tangent-space normal map (.png)");
        } else if (download === "rough") {
          await canvasToPng(
            deriveRoughnessMap(result.color),
            `club-africain-26-27-atlas-${stem}-${res}px-ROUGHNESS.png`
          );
          onNotify("Derived PBR roughness map (.png)");
        }
      } catch (err) {
        console.error(err);
        onNotify("Atlas bake failed in this browser.");
      } finally {
        setBaking(false);
      }
    },
    [baking, pieces, resolveSvg, res, channel, mode, kitId, onNotify]
  );

  /** Bake color + guide + normal + roughness in one batch, each on its own canvas. */
  const handleBakeAll = useCallback(
    async () => {
      if (baking) return;
      setBaking(true);
      try {
        const result = await bakeAtlas(pieces, resolveSvg, res);
        setBakeMeta(result);
        const stem = mode === "six" ? "all-kits" : `${kitId}-pieces`;
        const maps: { name: string; canvas: HTMLCanvasElement }[] = [
          { name: `club-africain-26-27-atlas-${stem}-${res}px-ALBEDO.png`, canvas: result.color },
          { name: `club-africain-26-27-atlas-${stem}-${res}px-UV-GUIDE.png`, canvas: result.guide },
          { name: `club-africain-26-27-atlas-${stem}-${res}px-NORMAL.png`, canvas: deriveNormalMap(result.color, 1.6) },
          { name: `club-africain-26-27-atlas-${stem}-${res}px-ROUGHNESS.png`, canvas: deriveRoughnessMap(result.color) },
        ];
        for (const map of maps) {
          await canvasToPng(map.canvas, map.name);
          await new Promise((r) => window.setTimeout(r, 220));
        }
        setChannelDataUrl(result.color.toDataURL("image/png"));
        setChannel("color");
        onNotify(`Baked & downloaded all 4 maps (${stem} · ${res}px)`);
      } catch (err) {
        console.error(err);
        onNotify("Batch bake failed in this browser.");
      } finally {
        setBaking(false);
      }
    },
    [baking, pieces, resolveSvg, res, mode, kitId, onNotify]
  );

  const switchChannel = (next: MapChannel) => {
    setChannel(next);
    if (next !== "color") {
      void handleBake("none", next);
    }
  };

  const handleSpecJson = () => {
    const placements: PiecePlacement[] = pieces.map((def) => {
      const fit = fitPiece(def, res);
      return {
        def,
        ...fit,
        uv: {
          u0: def.rect.x,
          v0: def.rect.y,
          u1: def.rect.x + def.rect.w,
          v1: def.rect.y + def.rect.h,
        },
        mm: { w: fit.w * fit.mmPerPx, h: fit.h * fit.mmPerPx },
        mirrored: def.flipped,
      };
    });
    const payload = {
      vendor: "Club Africain — LEFRI9I Atelier",
      phase: "02 — UV Texture Atlas",
      layout: mode,
      rearEdition,
      resolution: res,
      garmentHeightMm: 730,
      channels: ["albedo", "uvGuide", "normal", "roughness"],
      pieces: placements.map(({ def, uv, mm, mirrored, mmPerPx, scale }) => ({
        label: def.label,
        kind: def.kindLabel,
        kit: def.kitId,
        viewBox: def.viewBox,
        mirrored,
        note: def.note,
        uv,
        mm: { w: Number(mm.w.toFixed(1)), h: Number(mm.h.toFixed(1)) },
        scale: Number(scale.toFixed(4)),
        mmPerPx: Number(mmPerPx.toFixed(3)),
      })),
    };
    downloadTextFile(
      JSON.stringify(payload, null, 2),
      `club-africain-26-27-atlas-${mode === "six" ? "all-kits" : kitId}-uv-spec.json`,
      "application/json"
    );
    onNotify("Downloaded UV layout spec (.json)");
  };

  const handleChecker = () => {
    void canvasToPng(checkerboardCanvas(res, res, 16), `uv-checkerboard-${res}px.png`);
    onNotify("Downloaded UV checkerboard validation map (.png)");
  };

  const selectedKit = KITS_2627.find((k) => k.id === selected.kitId) ?? activeKit;
  const selectedFit = fitPiece(selected, res);

  return (
    <div className="space-y-6" data-phase="uv-atlas">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#C81018] uppercase">
            <span>Phase 02 · UV Texture Atlas</span>
            <span className="text-[#111214]/25">/</span>
            <span className="text-emerald-700">Live From Approved 2D SVG Layers</span>
          </div>
          <h1 className="mt-1 font-display font-black text-3xl sm:text-4xl tracking-tight">
            Pattern-Piece &amp; 6-Panel UV Atlas
          </h1>
          <p className="mt-1 text-sm text-[#5D5F66] max-w-2xl">
            Every approved 2D kit panel (including the unified Home, Away &amp; white-numbered Third
            match/shop backs) is packed into a square UV coordinate sheet with aspect-preserving fit,
            UV island cages, Sobel normal maps, and PBR roughness maps ready for 3D unwrapping.
          </p>
        </div>

        <div className="flex items-center gap-1 bg-white p-1.5 rounded-xl border border-[#E2E0DA] shrink-0">
          <button
            onClick={() => setMode("six")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              mode === "six" ? "bg-[#111214] text-white" : "text-[#5D5F66] hover:text-[#111214]"
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" /> Six-Panel Atlas (All 3 Kits)
          </button>
          <button
            onClick={() => setMode("pieces")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              mode === "pieces" ? "bg-[#111214] text-white" : "text-[#5D5F66] hover:text-[#111214]"
            }`}
          >
            <Grid2X2 className="w-3.5 h-3.5" /> Pattern Pieces (9 Islands)
          </button>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-wrap items-center gap-3 bg-white rounded-2xl border border-[#E2E0DA] px-4 py-3">
        {mode === "pieces" && (
          <div className="flex items-center gap-1.5">
            {KITS_2627.map((k) => (
              <button
                key={k.id}
                onClick={() => setKitId(k.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  kitId === k.id ? "bg-[#111214] text-white" : "bg-[#F3F2EE] text-[#5D5F66] hover:text-[#111214]"
                }`}
              >
                {k.id === "home" ? "Home" : k.id === "away" ? "Away Gris" : "Third Noir"}
              </button>
            ))}
          </div>
        )}

        <RearEditionSelect edition={rearEdition} onChange={setRearEdition} />

        <div className="flex items-center gap-1 bg-[#F3F2EE] p-1 rounded-lg">
          {(
            [
              { id: "color", label: "Albedo / Color" },
              { id: "guide", label: "UV Cage" },
              { id: "normal", label: "Normal Map" },
              { id: "rough", label: "Roughness" },
            ] as const
          ).map((ch) => (
            <button
              key={ch.id}
              onClick={() => switchChannel(ch.id)}
              className={`px-2.5 py-1 rounded-md text-xs font-bold transition cursor-pointer ${
                channel === ch.id ? "bg-white text-[#111214] shadow-2xs" : "text-[#5D5F66] hover:text-[#111214]"
              }`}
            >
              {ch.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => setShowUvOverlay((v) => !v)}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-bold transition cursor-pointer ${
            showUvOverlay
              ? "border-sky-600/40 bg-sky-50 text-sky-800"
              : "border-[#D8D6CF] bg-white text-[#5D5F66]"
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          UV Bounds: {showUvOverlay ? "ON" : "OFF"}
        </button>

        <div className="flex items-center gap-1.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#5D5F66]">Bake Size</span>
          {RESOLUTIONS.map((r) => (
            <button
              key={r}
              onClick={() => setRes(r)}
              className={`px-2.5 py-1.5 rounded-lg font-mono text-[11px] font-bold transition cursor-pointer ${
                res === r ? "bg-[#C81018] text-white" : "bg-[#F3F2EE] text-[#5D5F66] hover:text-[#111214]"
              }`}
            >
              {r}px
            </button>
          ))}
        </div>

        <div className="ml-auto flex flex-wrap items-center gap-2">
          <button
            onClick={() => handleBake("color")}
            disabled={baking}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#E40615] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#ff1b2a] disabled:opacity-50 transition cursor-pointer"
          >
            {baking ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Package className="w-3.5 h-3.5" />}
            Download {res}px PNG
          </button>
          <button
            onClick={() => handleBake("guide")}
            disabled={baking}
            className="rounded-lg border border-[#D8D6CF] bg-white px-3 py-2 text-xs font-bold hover:border-sky-700 disabled:opacity-50 transition cursor-pointer"
          >
            UV Guide PNG
          </button>
          <button
            onClick={() => handleBake("normal")}
            disabled={baking}
            className="rounded-lg border border-[#D8D6CF] bg-white px-3 py-2 text-xs font-bold hover:border-[#111214] disabled:opacity-50 transition cursor-pointer"
          >
            Normal PNG
          </button>
          <button
            onClick={() => handleBake("rough")}
            disabled={baking}
            className="rounded-lg border border-[#D8D6CF] bg-white px-3 py-2 text-xs font-bold hover:border-[#111214] disabled:opacity-50 transition cursor-pointer"
          >
            Roughness PNG
          </button>
          <button
            onClick={handleChecker}
            className="rounded-lg border border-[#D8D6CF] bg-white px-3 py-2 text-xs font-bold hover:border-[#111214] transition cursor-pointer"
          >
            Checker
          </button>
          <button
            onClick={handleSpecJson}
            className="rounded-lg border border-[#D8D6CF] bg-white px-3 py-2 font-mono text-[11px] font-bold hover:border-[#111214] transition cursor-pointer"
          >
            UV .json
          </button>
          <button
            onClick={handleBakeAll}
            disabled={baking}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#111214] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#C81018] disabled:opacity-50 transition cursor-pointer"
          >
            {baking ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Package className="w-3.5 h-3.5" />}
            Bake All 4 Maps
          </button>
        </div>
      </div>

      {/* Main Live UV Atlas Stage + Piece Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-5 items-start">
        <div className="bg-white rounded-2xl border border-[#E2E0DA] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#5D5F66]">
              UV Space [0..1 × 0..1] · Target Resolution {res}×{res}px · {pieces.length} UV Islands ({rearEdition} back)
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-700 font-bold">
              <Sparkles className="w-3.5 h-3.5" /> LIVE UV SHEET READY
            </span>
          </div>

          {/* Square [0..1 x 0..1] UV Atlas Viewport */}
          <div
            className="relative rounded-xl overflow-hidden border border-[#DCDAD3] checker-alpha aspect-square w-full"
            data-atlas-stage={mode}
          >
            {channel !== "color" && channelDataUrl ? (
              <img
                src={channelDataUrl}
                alt={`Baked ${channel} map`}
                className="w-full h-full object-contain block"
              />
            ) : (
              /* Live Vector UV Sheet — renders every island at its exact normalized UV rect */
              <div className="relative w-full h-full">
                {pieces.map((def) => {
                  const k = KITS_2627.find((item) => item.id === def.kitId) ?? activeKit;
                  const isBack = def.key.endsWith("-back");
                  const isSelected = def.key === selectedKey;
                  const fit = fitPiece(def, res);
                  return (
                    <button
                      key={def.key}
                      type="button"
                      onClick={() => setSelectedKey(def.key)}
                      style={{
                        left: `${def.rect.x * 100}%`,
                        top: `${def.rect.y * 100}%`,
                        width: `${def.rect.w * 100}%`,
                        height: `${def.rect.h * 100}%`,
                      }}
                      className={`group absolute p-1.5 flex items-center justify-center transition cursor-pointer text-left ${
                        showUvOverlay
                          ? isSelected
                            ? "border-2 border-[#E40615] bg-sky-500/[0.06] z-10"
                            : "border border-sky-600/45 hover:border-[#111214] bg-sky-500/[0.02]"
                          : ""
                      }`}
                    >
                      <div
                        className="w-full h-full flex items-center justify-center overflow-hidden"
                        style={def.flipped ? { transform: "scaleX(-1)" } : undefined}
                      >
                        <JerseyFlatLay
                          kit={k}
                          side={isBack ? "back" : "front"}
                          rearEdition={rearEdition}
                          colors={colorsByKit[k.id]}
                          layers={layers}
                          params={params}
                          viewBoxOverride={def.viewBox}
                          showShadow={false}
                          className="w-full h-full max-h-full max-w-full"
                        />
                      </div>

                      {showUvOverlay && (
                        <div className="pointer-events-none absolute inset-x-1 bottom-1 flex items-center justify-between gap-1 rounded bg-[#101114]/85 px-2 py-0.5 font-mono text-[9.5px] text-[#F5F4F0]">
                          <span className="font-bold truncate">{def.label}</span>
                          <span className="text-sky-300 shrink-0">
                            {Math.round(fit.w)}×{Math.round(fit.h)}px
                          </span>
                        </div>
                      )}
                      {showUvOverlay && def.flipped && (
                        <span className="pointer-events-none absolute top-1 right-1 rounded bg-amber-500/90 px-1.5 py-0.5 font-mono text-[8.5px] font-bold text-black">
                          ⇋ MIRROR
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Selected UV Island Detail Bar */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-4 items-center pt-3 border-t border-[#ECEAE4]">
            <div className="rounded-xl border border-[#E2E0DA] bg-[#F0EFEA] p-2 flex items-center justify-center h-[140px]">
              <JerseyFlatLay
                kit={selectedKit}
                side={selected.key.endsWith("-back") ? "back" : "front"}
                rearEdition={rearEdition}
                colors={colorsByKit[selectedKit.id]}
                layers={layers}
                params={params}
                viewBoxOverride={selected.viewBox}
                showShadow={false}
                className="w-full h-full"
              />
            </div>
            <div className="space-y-1.5">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#C81018] font-bold">
                Selected UV Island · {selected.kindLabel}
              </div>
              <div className="font-display font-black text-lg">{selected.label}</div>
              <div className="text-xs text-[#5D5F66] leading-relaxed">
                Source viewBox <span className="font-mono">{selected.viewBox}</span>
                {selected.note && <> · {selected.note}</>}
              </div>
              <div className="flex flex-wrap gap-1.5">
                <span className="font-mono text-[11px] text-[#111214] bg-[#F6F5F1] border border-[#E5E4DF] rounded-lg px-3 py-1.5">
                  UV [{selected.rect.x.toFixed(3)}, {selected.rect.y.toFixed(3)}] → [
                  {(selected.rect.x + selected.rect.w).toFixed(3)},{" "}
                  {(selected.rect.y + selected.rect.h).toFixed(3)}]
                </span>
                <span className="font-mono text-[11px] text-[#111214] bg-[#F6F5F1] border border-[#E5E4DF] rounded-lg px-3 py-1.5">
                  <span className="text-[#C81018] font-bold">
                    {Math.round(selectedFit.w)}×{Math.round(selectedFit.h)} px
                  </span>{" "}
                  · {selectedFit.mmPerPx.toFixed(2)} mm/px
                </span>
                <span className="font-mono text-[11px] text-[#111214] bg-[#F6F5F1] border border-[#E5E4DF] rounded-lg px-3 py-1.5">
                  {(selectedFit.w * selectedFit.mmPerPx).toFixed(0)} ×{" "}
                  {(selectedFit.h * selectedFit.mmPerPx).toFixed(0)} mm
                </span>
                {selected.flipped && (
                  <span className="font-mono text-[11px] text-amber-800 bg-amber-100 border border-amber-300 rounded-lg px-3 py-1.5">
                    ⇋ MIRRORED (sleeve R across x = 300)
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Rail: UV Island Table + Mathematical Spec */}
        <div className="bg-white rounded-2xl border border-[#E2E0DA] p-4">
          <h3 className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#111214] mb-2.5">
            UV Island Table ({pieces.length} islands)
          </h3>
          <div className="space-y-1 max-h-[540px] overflow-auto pr-1">
            {pieces.map((def) => {
              const active = def.key === selectedKey;
              const fit = bakeMeta?.placements.find((p) => p.def.key === def.key) ?? fitPiece(def, res);
              return (
                <button
                  key={def.key}
                  onClick={() => setSelectedKey(def.key)}
                  className={`w-full text-left rounded-lg border px-3 py-2 transition cursor-pointer ${
                    active
                      ? "border-[#C81018] bg-[#C81018]/6"
                      : "border-transparent bg-[#F6F5F1] hover:border-[#D8D6CF]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#111214]">{def.label}</span>
                    {def.flipped && (
                      <span className="font-mono text-[9px] font-bold text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded">
                        ⇋ MIRRORED
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-2 mt-0.5">
                    <span className="text-[10.5px] text-[#6E7078]">{def.kindLabel}</span>
                    <span className="font-mono text-[10px] text-[#42454C]">
                      {Math.round(fit.w)}×{Math.round(fit.h)}px · {fit.mmPerPx.toFixed(2)}mm/px
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-4 rounded-xl border border-[#E5E4DF] bg-[#F6F5F1] px-3.5 py-3 space-y-1.5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-[#111214] font-bold">
              Phase 02 Packing &amp; Normal Math
            </div>
            <p className="font-mono text-[10.5px] leading-relaxed text-[#42454C] break-words">
              scale = min(cellW/srcW, cellH/srcH) · mm/px = (730/640)/scale
            </p>
            <p className="font-mono text-[10.5px] leading-relaxed text-[#42454C] break-words">
              N = normalize((h(x-1)-h(x+1))·1.6, (h(y+1)-h(y-1))·1.6, 1)
            </p>
            <p className="text-[11px] text-[#5D5F66] leading-relaxed">
              Every island preserves its true garment aspect ratio with zero UV distortion. Ready for
              Phase 03 3D mesh unwrapping.
            </p>
          </div>
        </div>
      </div>

      {/* Off-screen SVG pool used when rasterizing high-res downloadable PNGs */}
      <div
        ref={poolRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          width: 600,
          height: 640,
          visibility: "hidden",
          pointerEvents: "none",
          zIndex: -1,
        }}
      >
        {KITS_2627.map((k) =>
          (["front", "back"] as const).map((side) => (
            <div key={`panel-${k.id}-${side}`} data-atlas-key={`panel-${k.id}-${side}`}>
              <JerseyFlatLay
                kit={k}
                side={side}
                rearEdition={rearEdition}
                colors={colorsByKit[k.id]}
                layers={layers}
                params={params}
                showShadow={false}
              />
            </div>
          ))
        )}
        {(
          [
            ["front", "130 60 340 580"],
            ["back", "130 60 340 580"],
            ["sleeveL", "22 98 178 190"],
            ["sleeveR", "400 98 178 190"],
            ["collar", "150 40 300 110"],
            ["crest", "312 100 126 172"],
            ["fabric", "130 270 340 250"],
            ["jacq", "300 400 120 120"],
            ["crest2", "312 100 126 172"],
          ] as const
        ).map(([name, vb]) => (
          <div key={`piece-${kitId}-${name}`} data-atlas-key={`piece-${kitId}-${name}`}>
            <JerseyFlatLay
              kit={activeKit}
              side={name === "back" ? "back" : "front"}
              rearEdition={rearEdition}
              colors={colorsByKit[kitId]}
              layers={layers}
              params={params}
              viewBoxOverride={vb}
              showShadow={false}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
