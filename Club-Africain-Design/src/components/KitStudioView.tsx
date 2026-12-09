import { useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  Columns2,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FlipHorizontal2,
  Image as ImageIcon,
  Info,
  RotateCcw,
  Ruler,
  SlidersHorizontal,
  Sparkles,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import {
  INSPECTION_MATS,
  KITS_2627,
  type DetailCallout,
  type KitColorOverrides,
  type KitId,
  type KitSpec,
  type MatId,
} from "../lib/kits";
import {
  downloadTextFile,
  exportSvgElementAsPng,
  exportSvgElementAsSvg,
} from "../lib/colorMath";
import { MATCH_BACK_PREVIEW, type BackNameset, type RearEdition } from "../lib/matchBackMath";
import {
  JerseyFlatLay,
  type JerseyLayerFlags,
  type JerseyPatternParams,
} from "./JerseyFlatLay";
import { KitPrintPack } from "./KitPrintPack";
import { RearEditionSelect } from "./RearEditionSelect";

interface Props {
  selectedMode: "all" | KitId;
  onSelectMode: (mode: "all" | KitId) => void;
  colorsByKit: Record<KitId, KitColorOverrides>;
  onColorChange: (kitId: KitId, key: keyof KitColorOverrides, hex: string) => void;
  onResetKitColors: (kitId: KitId) => void;
  layers: JerseyLayerFlags;
  onToggleLayer: (key: keyof JerseyLayerFlags) => void;
  params: JerseyPatternParams;
  onParamChange: (key: keyof JerseyPatternParams, value: number) => void;
  onResetParams: () => void;
  matId: MatId;
  onMatChange: (mat: MatId) => void;
  onOpenAtlas: () => void;
  onNotify: (msg: string) => void;
}

type StageView = "front" | "back" | "dual" | "compare";

const LAYER_META: { key: keyof JerseyLayerFlags; label: string; hint: string }[] = [
  { key: "brushEdges", label: "Distressed Brush Edges", hint: "Traced from DSC00113 (off = straight line)" },
  { key: "jacquard", label: "Vertical-Bar Jacquard", hint: "Engineered Kelme 26/27 knit weave" },
  { key: "sleeveArt", label: "Sleeve Art / Tonal Graphic", hint: "Lion shoulders (H/A) · Third motif: front only" },
  { key: "chestSponsors", label: "Chest Sponsors", hint: "JII + authentic Ooredoo wordmark" },
  { key: "sleeveSponsors", label: "Sleeve Badges", hint: "Boga (left) & Natilait (right)" },
  { key: "backSponsors", label: "Back Marks & Motto", hint: "Rear motto and shop sponsors" },
  { key: "seamsAndMesh", label: "Side Mesh & Seams", hint: "Gussets, yoke & coverstitch" },
  { key: "fabricShading", label: "Soft Cloth Shading", hint: "Flat-lay volume & tension folds" },
  { key: "specGrid", label: "Size L Spec Rulers", hint: "73 × 54 cm measurement lines" },
];

export function KitStudioView({
  selectedMode,
  onSelectMode,
  colorsByKit,
  onColorChange,
  onResetKitColors,
  layers,
  onToggleLayer,
  params,
  onParamChange,
  onResetParams,
  matId,
  onMatChange,
  onOpenAtlas,
  onNotify,
}: Props) {
  const [triptychSide, setTriptychSide] = useState<"front" | "back">("front");
  const [stageView, setStageView] = useState<StageView>("front");
  const [zoom, setZoom] = useState(1);
  const [showPins, setShowPins] = useState(true);
  const [activeCallout, setActiveCallout] = useState<DetailCallout | null>(null);
  const [rearEdition, setRearEdition] = useState<RearEdition>("match");
  const [matchNameset, setMatchNameset] = useState<BackNameset>({ ...MATCH_BACK_PREVIEW, enabled: true });

  const activeSvgRef = useRef<SVGSVGElement | null>(null);
  const mat = INSPECTION_MATS.find((m) => m.id === matId) ?? INSPECTION_MATS[0];
  const activeKit: KitSpec | undefined =
    selectedMode === "all" ? undefined : KITS_2627.find((k) => k.id === selectedMode);
  const currentNameset = matchNameset;
  const updateNameset = (change: Partial<BackNameset>) =>
    setMatchNameset((current) => ({ ...current, ...change }));

  const backPropsFor = (_kitId: KitId) => ({
    rearEdition,
    showBackNumber: matchNameset.enabled,
    playerName: matchNameset.name,
    playerNumber: matchNameset.number,
  });

  const isKitCustomized = (k: KitSpec) =>
    JSON.stringify(colorsByKit[k.id]) !== JSON.stringify(k.defaultColors);

  const handleOpenKit = (id: KitId) => {
    onSelectMode(id);
    setActiveCallout(null);
    setZoom(1);
    setStageView(selectedMode === "all" ? triptychSide : stageView === "back" ? "back" : "front");
  };

  const handleSelectCallout = (callout: DetailCallout) => {
    setActiveCallout((prev) => (prev?.id === callout.id ? null : callout));
    if (stageView === "front" && callout.side === "back") setStageView("back");
    if (stageView === "back" && callout.side === "front") setStageView("front");
  };

  const handleExportSvg = () => {
    if (!activeSvgRef.current || !activeKit) return;
    const s = stageView === "back" ? "back" : "front";
    exportSvgElementAsSvg(activeSvgRef.current, `club-africain-26-27-${activeKit.id}-${s}.svg`);
    onNotify(`Exported SVG flat-lay (${activeKit.shortLabel} · ${s})`);
  };

  const handleExportPng = async () => {
    if (!activeSvgRef.current || !activeKit) return;
    const s = stageView === "back" ? "back" : "front";
    try {
      await exportSvgElementAsPng(
        activeSvgRef.current,
        `club-africain-26-27-${activeKit.id}-${s}.png`,
        1600
      );
      onNotify(`Exported transparent 1600px PNG (${activeKit.shortLabel} · ${s})`);
    } catch {
      onNotify("PNG export failed in this browser.");
    }
  };

  const handleExportSpecJson = () => {
    if (!activeKit) return;
    const payload = {
      club: "Club Africain (Founded 1920, Bab Jedid, Tunis)",
      season: activeKit.season,
      supplier: activeKit.supplier,
      source: activeKit.shopUrl,
      officialName: activeKit.officialName,
      priceTnd: activeKit.priceTnd,
      collarType: activeKit.collarType,
      sleeveConstruction: activeKit.sleeveConstruction,
      patternType: activeKit.patternType,
      colors: colorsByKit[activeKit.id],
      patternParams: params,
      backPreview: { edition: rearEdition, nameset: rearEdition === "match" ? matchNameset : null },
      swatches: activeKit.swatches,
    };
    downloadTextFile(
      JSON.stringify(payload, null, 2),
      `club-africain-26-27-${activeKit.id}-spec.json`,
      "application/json"
    );
    onNotify(`Exported JSON spec (${activeKit.shortLabel})`);
  };

  return (
    <div className="space-y-6">
      {/* Compact Strategy Reset Banner + Kit Mode Bar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#C81018] uppercase">
            <span>Phase 01 · 2D proofing — signed off</span>
            <span className="text-[#111214]/25">/</span>
            <span className="text-[#5D5F66]">Source: clubafricain.com/shop</span>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <h1 className="font-display font-black text-3xl sm:text-4xl tracking-tight text-[#111214]">
              {selectedMode === "all" ? "2026/27 Kelme Match Kits" : activeKit?.officialName}
            </h1>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/30 bg-emerald-50 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-800">
              <Check className="w-3 h-3" aria-hidden="true" /> 2D complete
            </span>
            <button
              onClick={onOpenAtlas}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#E40615] hover:bg-[#ff1b2a] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white transition cursor-pointer"
            >
              Phase 02 · Open UV Atlas <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          <p className="mt-1 text-sm text-[#5D5F66] max-w-2xl">
            {selectedMode === "all"
              ? "Legacy 3D models removed. Inspect and experiment on the authentic 2D Home, Away (two-tone grey, not sky blue), and Third flat-lays with optically traced brush-stroke hoops, feline sleeve arcs, tonal ornamental graphics, and the corrected silver-star crest."
              : activeKit?.description}
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-xl border border-[#E2E0DA] shadow-xs shrink-0">
          <button
            onClick={() => {
              onSelectMode("all");
              setActiveCallout(null);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              selectedMode === "all"
                ? "bg-[#111214] text-white"
                : "text-[#5D5F66] hover:text-[#111214] hover:bg-[#F3F2EE]"
            }`}
          >
            All 3 Triptych
          </button>
          {KITS_2627.map((k) => {
            const active = selectedMode === k.id;
            return (
              <button
                key={k.id}
                onClick={() => handleOpenKit(k.id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  active
                    ? "bg-[#111214] text-white"
                    : "text-[#5D5F66] hover:text-[#111214] hover:bg-[#F3F2EE]"
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full border border-black/20 shrink-0"
                  style={{
                    background: `linear-gradient(135deg, ${colorsByKit[k.id].primary} 52%, ${
                      colorsByKit[k.id].collarMain === colorsByKit[k.id].primary
                        ? colorsByKit[k.id].secondary
                        : colorsByKit[k.id].collarMain
                    } 52%)`,
                  }}
                />
                <span>{k.id === "home" ? "Officiel" : k.id === "away" ? "Extérieur Gris" : "Third Noir"}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ============================ TRIPTYCH VIEW ============================ */}
      {selectedMode === "all" && (
        <div className="space-y-5">
          {/* Quick toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-xl border border-[#E2E0DA] px-4 py-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setTriptychSide((s) => (s === "front" ? "back" : "front"))}
                className="flex items-center gap-1.5 rounded-lg border border-[#D8D6CF] bg-[#F6F5F1] px-3 py-1.5 text-xs font-bold text-[#111214] hover:border-[#111214] transition cursor-pointer"
              >
                <FlipHorizontal2 className="w-3.5 h-3.5" />
                Flip All: {triptychSide === "front" ? "Showing Front" : "Showing Back"}
              </button>
              {triptychSide === "back" && <RearEditionSelect edition={rearEdition} onChange={setRearEdition} />}
              <button
                onClick={() => onToggleLayer("brushEdges")}
                className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                  layers.brushEdges
                    ? "border-[#C81018]/30 bg-[#C81018]/8 text-[#A30B12]"
                    : "border-[#D8D6CF] bg-white text-[#5D5F66]"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                {layers.brushEdges ? "Brush Edges: ON (Real)" : "Straight Lines (Old)"}
              </button>
              <button
                onClick={() => onToggleLayer("sleeveArt")}
                className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  layers.sleeveArt
                    ? "border-[#111214]/25 bg-[#F3F2EE] text-[#111214]"
                    : "border-[#D8D6CF] bg-white text-[#5D5F66]"
                }`}
              >
                Sleeve Art & Tonal Graphic: {layers.sleeveArt ? "ON" : "OFF"}
              </button>
              <button
                onClick={() => onToggleLayer("specGrid")}
                className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  layers.specGrid
                    ? "border-sky-600/40 bg-sky-50 text-sky-800"
                    : "border-[#D8D6CF] bg-white text-[#5D5F66]"
                }`}
              >
                <Ruler className="w-3.5 h-3.5" />
                Rulers
              </button>
            </div>

            {/* Proofing Mat Selector */}
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#5D5F66]">
                Proofing Mat
              </span>
              <div className="flex items-center gap-1">
                {INSPECTION_MATS.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => onMatChange(m.id)}
                    title={`${m.label} — ${m.note}`}
                    className={`w-6 h-6 rounded-full border-2 transition cursor-pointer ${
                      matId === m.id
                        ? "border-[#C81018] scale-110 ring-2 ring-[#C81018]/25"
                        : "border-black/15 hover:scale-105"
                    }`}
                    style={{ background: m.bg }}
                    aria-label={`Set mat to ${m.label}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* 3-Column Kit Flat-Lay Triptych */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {KITS_2627.map((k, idx) => {
              const col = colorsByKit[k.id];
              const reference =
                triptychSide === "front" ? k.refs.front : rearEdition === "shop" ? k.refs.back : undefined;
              return (
                <article
                  key={k.id}
                  className="group bg-white rounded-2xl border border-[#E2E0DA] overflow-hidden flex flex-col shadow-xs hover:border-[#111214]/40 transition-colors"
                >
                  {/* Top metadata line */}
                  <div className="px-4 py-3 border-b border-[#ECEAE4] flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono text-[10.5px] font-bold text-[#C81018]">
                        0{idx + 1}
                      </span>
                      <h2 className="font-display font-black text-[15px] truncate">
                        {k.officialName}
                      </h2>
                    </div>
                    <span className="font-mono text-[11px] font-semibold text-[#5D5F66] shrink-0">
                      {k.priceTnd} DT
                    </span>
                  </div>

                  {/* Flat-lay proofing canvas */}
                  <div
                    onClick={() => handleOpenKit(k.id)}
                    className={`relative aspect-[1/1.04] p-4 flex items-center justify-center cursor-pointer transition-colors ${
                      mat.dark ? "mat-grid-dark" : "mat-grid-light"
                    }`}
                    style={{ backgroundColor: mat.bg }}
                  >
                    <JerseyFlatLay
                      kit={k}
                      side={triptychSide}
                      colors={col}
                      layers={layers}
                      params={params}
                      {...backPropsFor(k.id)}
                      className="w-full h-full max-h-[400px] transition-transform duration-300 group-hover:scale-[1.025]"
                    />
                    {reference && (
                      <div
                        className="absolute bottom-3 left-3 w-12 h-12 rounded-lg overflow-hidden border-2 border-white/85 shadow-md"
                        title="Official photo from clubafricain.com/shop"
                      >
                        <img src={reference} alt={`Official reference: ${k.officialName}`} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div
                      className={`absolute top-3 right-3 font-mono text-[9.5px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        mat.dark
                          ? "bg-black/45 text-white/80 border border-white/15"
                          : "bg-white/80 text-[#111214]/70 border border-black/10"
                      }`}
                    >
                      {triptychSide === "back" ? `${rearEdition} back` : triptychSide} · {k.supplier}
                    </div>
                    {isKitCustomized(k) && (
                      <div className="absolute top-3 left-3 font-mono text-[9px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#C81018] text-white">
                        Edited
                      </div>
                    )}
                  </div>

                  {/* Proportional True-Color Palette Bar */}
                  <div className="flex h-3.5 w-full border-y border-[#ECEAE4]">
                    {k.swatches.map((sw) => {
                      const liveHex = sw.editableKey ? col[sw.editableKey] : sw.hex;
                      return (
                        <div
                          key={sw.id}
                          style={{
                            width: `${sw.ratio ?? 16}%`,
                            backgroundColor: liveHex,
                          }}
                          title={`${sw.name}: ${liveHex} (${sw.ratio}%)`}
                        />
                      );
                    })}
                  </div>

                  {/* Swatch Chips + Details */}
                  <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {k.swatches.slice(0, 4).map((sw) => {
                          const liveHex = sw.editableKey ? col[sw.editableKey] : sw.hex;
                          return (
                            <span
                              key={sw.id}
                              className="inline-flex items-center gap-1.5 rounded-md border border-[#E6E4DE] bg-[#FAF9F6] px-2 py-0.5 font-mono text-[10px] text-[#33363C]"
                            >
                              <span
                                className="w-2.5 h-2.5 rounded-xs border border-black/15"
                                style={{ background: liveHex }}
                              />
                              {liveHex}
                            </span>
                          );
                        })}
                      </div>
                      <p className="text-[12.5px] leading-relaxed text-[#5D5F66]">
                        <span className="font-semibold text-[#111214]">Key detail:</span>{" "}
                        {k.id === "home" &&
                          "Optically traced torn red/white brush hoops, white mitered V-insert, maroon roaring feline upper sleeves, white mesh side panels."}
                        {k.id === "away" &&
                          "True cool silver-grey & charcoal-slate (not sky blue), monochrome feline sleeves, topstitched crescent back yoke."}
                        {k.id === "third" &&
                          "Obsidian black with photo-fitted interlocking scrolls on the FRONT only — the back panel and rear sleeves stay clean jacquard black. White-tipped red polo collar and mono white sleeve badges."}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#F0EFEA]">
                      <a
                        href={k.shopUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[10.5px] text-[#5D5F66] hover:text-[#C81018] transition"
                      >
                        Official page <ExternalLink className="w-3 h-3" />
                      </a>
                      <button
                        onClick={() => handleOpenKit(k.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#111214] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#C81018] transition cursor-pointer"
                      >
                        Inspect & Experiment
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* What Changed / Audit Callout Strip */}
          <div className="rounded-2xl border border-[#E2E0DA] bg-white p-5">
            <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#111214] mb-3">
              <Info className="w-4 h-4 text-[#C81018]" />
              Verified Audit Corrections vs. Previous Attempt
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <AuditChip
                title="Wrong Away Kit & Mixed Seasons"
                before="24/25 Umbro Home + 25/26 sky-blue Away"
                after="Unified 2026/27 Kelme catalog (Home, Extérieur Gris, Third Noir — 159 DT)"
              />
              <AuditChip
                title="Inverted Crest & Missing Star"
                before="White ribbon, red script, sans-serif 1920, no star"
                after="Red ribbon, white script, serif 1920, red-first hoops + metallic silver star"
              />
              <AuditChip
                title="Straight-Line Simplification"
                before="Ruler-flat rectangles & straight diagonal stripes"
                after="Brush edges traced from DSC00113, Third scrolls & Home/Away lion shoulders fitted from official photos"
              />
              <AuditChip
                title="Missing Real Sponsors & Trims"
                before="Only Ooredoo; generic torus collar"
                after="JII + Ooredoo, Boga, Natilait (mono on Third), Wifak Bank, Stil, polo & V-insert"
              />
            </div>
          </div>
        </div>
      )}

      {/* ============================ SINGLE-KIT FOCUS STUDIO ============================ */}
      {activeKit && (
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_340px] gap-6 items-start">
          {/* LEFT: Main Interactive Proofing Canvas + Macro Comparison */}
          <div className="space-y-4">
            {/* Stage Controls Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2 bg-white rounded-xl border border-[#E2E0DA] px-3.5 py-2.5">
              {/* View mode */}
              <div className="flex items-center gap-1 bg-[#F3F2EE] p-1 rounded-lg">
                {(
                  [
                    { id: "front", label: "Front" },
                    { id: "back", label: "Back" },
                    { id: "dual", label: "Front + Back", icon: Columns2 },
                    { id: "compare", label: "vs. Shop Photo", icon: ImageIcon },
                  ] as const
                ).map((v) => (
                  <button
                    key={v.id}
                    onClick={() => {
                      setStageView(v.id);
                      setActiveCallout(null);
                    }}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold transition cursor-pointer ${
                      stageView === v.id
                        ? "bg-white text-[#111214] shadow-xs"
                        : "text-[#5D5F66] hover:text-[#111214]"
                    }`}
                  >
                    {"icon" in v && <v.icon className="w-3.5 h-3.5" />}
                    {v.label}
                  </button>
                ))}
              </div>

              {/* Zoom + Pins + Mat */}
              <div className="flex flex-wrap items-center gap-3">
                {(stageView === "front" || stageView === "back") && (
                  <>
                    <button
                      onClick={() => setShowPins((p) => !p)}
                      className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold transition cursor-pointer ${
                        showPins
                          ? "border-[#C81018]/35 bg-[#C81018]/10 text-[#A30B12]"
                          : "border-[#DEDCD5] text-[#5D5F66]"
                      }`}
                    >
                      Callout Pins: {showPins ? "ON" : "OFF"}
                    </button>
                    <div className="flex items-center gap-1 border border-[#DEDCD5] rounded-lg px-1.5 py-0.5">
                      <button
                        onClick={() => setZoom((z) => Math.max(0.9, Number((z - 0.2).toFixed(2))))}
                        className="p-1 hover:text-[#C81018] cursor-pointer"
                        title="Zoom out"
                      >
                        <ZoomOut className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-mono text-[11px] w-10 text-center font-semibold">
                        {Math.round(zoom * 100)}%
                      </span>
                      <button
                        onClick={() => setZoom((z) => Math.min(2.2, Number((z + 0.2).toFixed(2))))}
                        className="p-1 hover:text-[#C81018] cursor-pointer"
                        title="Zoom in"
                      >
                        <ZoomIn className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </>
                )}

                <div className="flex items-center gap-1">
                  {INSPECTION_MATS.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => onMatChange(m.id)}
                      title={`${m.label} (${m.bg})`}
                      className={`w-5 h-5 rounded-full border-2 transition cursor-pointer ${
                        matId === m.id ? "border-[#C81018] scale-110" : "border-black/15"
                      }`}
                      style={{ background: m.bg }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Proofing Stage Surface */}
            <div
              className={`relative rounded-2xl border border-[#DCDAD3] overflow-hidden min-h-[520px] sm:min-h-[600px] flex items-center justify-center p-4 sm:p-8 transition-colors ${
                mat.dark ? "mat-grid-dark" : "mat-grid-light"
              }`}
              style={{ backgroundColor: mat.bg }}
            >
              {/* Single Front or Back with Interactive Callout Pins */}
              {(stageView === "front" || stageView === "back") && (
                <div className="w-full overflow-auto flex items-center justify-center">
                  <div
                    className="relative w-full max-w-[540px] aspect-[600/640] transition-transform duration-200 origin-center"
                    style={{ transform: `scale(${zoom})` }}
                  >
                    <JerseyFlatLay
                      ref={activeSvgRef}
                      kit={activeKit}
                      side={stageView}
                      colors={colorsByKit[activeKit.id]}
                      layers={layers}
                      params={params}
                      {...backPropsFor(activeKit.id)}
                      className="w-full h-full block"
                    />
                    {/* Interactive Numbered Callout Pins */}
                    {showPins &&
                      activeKit.callouts
                        .filter((c) => c.side === stageView)
                        .map((callout) => {
                          const isSelected = activeCallout?.id === callout.id;
                          return (
                            <button
                              key={callout.id}
                              onClick={() => handleSelectCallout(callout)}
                              style={{ left: `${callout.xPct}%`, top: `${callout.yPct}%` }}
                              className="group absolute -translate-x-1/2 -translate-y-1/2 z-10 cursor-pointer"
                              title={callout.label}
                            >
                              {isSelected && (
                                <span className="absolute inset-0 rounded-full bg-[#E40615] animate-pin-ring" />
                              )}
                              <span
                                className={`relative flex items-center justify-center w-7 h-7 rounded-full font-mono text-[10px] font-bold border-2 shadow-lg transition-transform ${
                                  isSelected
                                    ? "bg-[#E40615] text-white border-white scale-115"
                                    : "bg-[#111214]/90 text-white border-white/90 group-hover:scale-110 group-hover:bg-[#E40615]"
                                }`}
                              >
                                {callout.index}
                              </span>
                            </button>
                          );
                        })}
                  </div>
                </div>
              )}

              {/* Dual Front + Back View */}
              {stageView === "dual" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-[980px]">
                  {(["front", "back"] as const).map((s) => (
                    <div key={s} className="flex flex-col items-center">
                      <span
                        className={`mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] ${
                          mat.dark ? "text-white/60" : "text-[#111214]/60"
                        }`}
                      >
                        {s === "front" ? "01 · Front Panel" : "02 · Back Panel"}
                      </span>
                      <JerseyFlatLay
                        ref={s === "front" ? activeSvgRef : undefined}
                        kit={activeKit}
                        side={s}
                        colors={colorsByKit[activeKit.id]}
                        layers={layers}
                        params={params}
                        {...backPropsFor(activeKit.id)}
                        className="w-full max-w-[440px]"
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* Side-by-Side Comparison w/ Official Shop Photo */}
              {stageView === "compare" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-[960px] items-center">
                  <div className="flex flex-col items-center">
                    <span
                      className={`mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] ${
                        mat.dark ? "text-white/65" : "text-[#111214]/65"
                      }`}
                    >
                      Our Live 2D Vector (D65 Calibrated)
                    </span>
                    <JerseyFlatLay
                      ref={activeSvgRef}
                      kit={activeKit}
                      side="front"
                      colors={colorsByKit[activeKit.id]}
                      layers={layers}
                      params={params}
                      className="w-full max-w-[430px]"
                    />
                  </div>
                  <div className="flex flex-col items-center gap-3">
                    <span
                      className={`font-mono text-[10px] font-bold uppercase tracking-[0.2em] ${
                        mat.dark ? "text-white/65" : "text-[#111214]/65"
                      }`}
                    >
                      Official Photo · clubafricain.com/shop
                    </span>
                    <div className="w-full max-w-[400px] aspect-square rounded-xl overflow-hidden border-2 border-white/80 shadow-xl bg-black">
                      <img
                        src={activeKit.refs.front}
                        alt={`Official ${activeKit.officialName}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-2 w-full max-w-[400px]">
                      {activeKit.refs.macros.slice(0, 3).map((m, i) => (
                        <div
                          key={i}
                          className="rounded-lg overflow-hidden border border-white/50 aspect-square bg-black"
                          title={m.caption}
                        >
                          <img src={m.img} alt={m.caption} className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom corner metadata tag */}
              <div
                className={`absolute bottom-3 left-4 font-mono text-[10px] ${
                  mat.dark ? "text-white/45" : "text-[#111214]/45"
                }`}
              >
                MAT: {mat.label.toUpperCase()} ({mat.bg}) · {activeKit.shopHandle}
              </div>
            </div>

            {/* Detail Callout Quick Pills & Active 2.6x Macro Loupe */}
            <div className="bg-white rounded-2xl border border-[#E2E0DA] p-4 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#5D5F66]">
                  Macro Detail Hotspots (click to compare vector vs. real photo)
                </span>
                {activeCallout && (
                  <button
                    onClick={() => setActiveCallout(null)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#5D5F66] hover:text-[#111214] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" /> Close loupe
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {activeKit.callouts.map((c) => {
                  const active = activeCallout?.id === c.id;
                  return (
                    <button
                      key={c.id}
                      onClick={() => handleSelectCallout(c)}
                      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                        active
                          ? "border-[#C81018] bg-[#C81018] text-white"
                          : "border-[#E2E0DA] bg-[#FAF9F6] text-[#111214] hover:border-[#111214]"
                      }`}
                    >
                      <span className={`font-mono text-[10px] ${active ? "text-white/80" : "text-[#C81018]"}`}>
                        {c.index}
                      </span>
                      <span>{c.label}</span>
                      <span className={`font-mono text-[9px] uppercase ${active ? "text-white/75" : "text-[#7A7C84]"}`}>
                        ({c.side})
                      </span>
                    </button>
                  );
                })}
              </div>

              {activeCallout && (
                <div className="grid grid-cols-1 md:grid-cols-[200px_200px_1fr] gap-4 pt-3 border-t border-[#ECEAE4] items-center">
                  {/* Lossless cropped vector */}
                  <div>
                    <div className="font-mono text-[9.5px] uppercase tracking-wider text-[#5D5F66] mb-1.5">
                      2.6× Vector Loupe
                    </div>
                    <div
                      className="aspect-square rounded-xl border border-[#DCDAD3] overflow-hidden flex items-center justify-center"
                      style={{ backgroundColor: mat.bg }}
                    >
                      <JerseyFlatLay
                        kit={activeKit}
                        side={activeCallout.side}
                        colors={colorsByKit[activeKit.id]}
                        layers={layers}
                        params={params}
                        viewBoxOverride={activeCallout.macroViewBox}
                        showShadow={false}
                        {...backPropsFor(activeKit.id)}
                        className="w-full h-full"
                      />
                    </div>
                  </div>
                  {/* Official real macro photo */}
                  <div>
                    <div className="font-mono text-[9.5px] uppercase tracking-wider text-[#5D5F66] mb-1.5">
                      Official Photo Crop
                    </div>
                    <div className="aspect-square rounded-xl border border-[#DCDAD3] overflow-hidden bg-black">
                      <img
                        src={activeCallout.refPhoto}
                        alt={activeCallout.label}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  {/* Engineering description */}
                  <div className="space-y-2">
                    <div className="font-mono text-[10px] text-[#C81018] font-bold">
                      DETAIL {activeCallout.index} · {activeCallout.refCaption}
                    </div>
                    <h3 className="font-display font-black text-lg">{activeCallout.label}</h3>
                    <p className="text-xs sm:text-[13px] text-[#42454C] leading-relaxed">
                      {activeCallout.summary}
                    </p>
                    <div className="rounded-lg bg-amber-50 border border-amber-200 px-3 py-2 text-[11.5px] text-amber-950">
                      <span className="font-bold">What was wrong before:</span>{" "}
                      {activeCallout.vsOldMistake}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: Compact Studio Experimentation Rail */}
          <aside className="space-y-4">
            {/* Live Color Swatches */}
            <div className="bg-white rounded-2xl border border-[#E2E0DA] p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#111214]">
                  Kit Palette (Live Edit)
                </h3>
                {isKitCustomized(activeKit) && (
                  <button
                    onClick={() => {
                      onResetKitColors(activeKit.id);
                      onNotify(`Reset ${activeKit.shortLabel} to official 26/27 colors`);
                    }}
                    className="inline-flex items-center gap-1 font-mono text-[10px] text-[#C81018] hover:underline cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" /> Reset
                  </button>
                )}
              </div>
              <div className="space-y-2">
                {activeKit.swatches
                  .filter((s) => s.editableKey)
                  .map((sw) => {
                    const key = sw.editableKey!;
                    const val = colorsByKit[activeKit.id][key];
                    return (
                      <label
                        key={sw.id}
                        className="flex items-center justify-between gap-2.5 p-1.5 rounded-lg hover:bg-[#F6F5F1] transition cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="relative w-7 h-7 rounded-md border border-black/15 shrink-0 overflow-hidden shadow-xs">
                            <input
                              type="color"
                              value={val}
                              onChange={(e) => onColorChange(activeKit.id, key, e.target.value.toUpperCase())}
                              className="absolute -inset-2 w-12 h-12 cursor-pointer opacity-0"
                            />
                            <span className="block w-full h-full" style={{ backgroundColor: val }} />
                          </span>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-[#111214] truncate">{sw.name}</div>
                            <div className="text-[10px] text-[#6E7078] truncate">{sw.pantone}</div>
                          </div>
                        </div>
                        <span className="font-mono text-[10.5px] font-semibold text-[#33363C] shrink-0">
                          {val}
                        </span>
                      </label>
                    );
                  })}
              </div>
            </div>

            {/* Organic Texture & Detail Sliders */}
            <div className="bg-white rounded-2xl border border-[#E2E0DA] p-4 space-y-3.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#111214]">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#C81018]" />
                  Organic Detail Sliders
                </div>
                <button
                  onClick={onResetParams}
                  className="font-mono text-[10px] text-[#5D5F66] hover:text-[#111214] cursor-pointer"
                >
                  Default
                </button>
              </div>

              {activeKit.patternType === "brush-hoops" ? (
                <>
                  <ParamSlider
                    label="Brush Edge Roughness"
                    value={params.brushAmplitude}
                    min={0}
                    max={1.8}
                    step={0.05}
                    display={
                      params.brushAmplitude === 0
                        ? "STRAIGHT"
                        : `${Math.round(params.brushAmplitude * 100)}%${
                            Math.abs(params.brushAmplitude - 0.6) < 0.001 ? " ✓" : ""
                          }`
                    }
                    onChange={(v) => onParamChange("brushAmplitude", v)}
                  />
                  <ParamSlider
                    label="Ink Flecks & Tears"
                    value={params.fleckDensity}
                    min={0}
                    max={1.6}
                    step={0.05}
                    display={`${Math.round(params.fleckDensity * 100)}%`}
                    onChange={(v) => onParamChange("fleckDensity", v)}
                  />
                </>
              ) : (
                <ParamSlider
                  label="Tonal Artwork Contrast"
                  value={params.tonalContrast}
                  min={0.6}
                  max={3.2}
                  step={0.05}
                  display={`${params.tonalContrast.toFixed(1)}×`}
                  onChange={(v) => onParamChange("tonalContrast", v)}
                />
              )}

              <ParamSlider
                label="Jacquard Knit Relief"
                value={params.jacquardStrength}
                min={0}
                max={2.0}
                step={0.05}
                display={`${Math.round(params.jacquardStrength * 100)}%`}
                onChange={(v) => onParamChange("jacquardStrength", v)}
              />
            </div>

            {/* Layer Visibility Stack */}
            <div className="bg-white rounded-2xl border border-[#E2E0DA] p-4">
              <h3 className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#111214] mb-2.5">
                Layer Inspector
              </h3>
              <div className="space-y-1">
                {LAYER_META.map((item) => {
                  const on = layers[item.key];
                  return (
                    <button
                      key={item.key}
                      onClick={() => onToggleLayer(item.key)}
                      className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-left transition cursor-pointer ${
                        on ? "bg-[#F6F5F1] text-[#111214]" : "text-[#8A8C94] hover:bg-[#FAF9F6]"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold truncate">{item.label}</div>
                        <div className="text-[10px] text-[#787A82] truncate">{item.hint}</div>
                      </div>
                      {on ? (
                        <Eye className="w-3.5 h-3.5 text-[#111214] shrink-0" />
                      ) : (
                        <EyeOff className="w-3.5 h-3.5 text-[#A5A7AE] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

                        <div className="bg-white rounded-2xl border border-[#E2E0DA] p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#111214]">
                  Back Edition &amp; Nameset
                </span>
                {rearEdition === "match" && (
                  <button
                    aria-pressed={currentNameset.enabled}
                    onClick={() => {
                      updateNameset({ enabled: !currentNameset.enabled });
                      if (stageView !== "dual") setStageView("back");
                    }}
                    className={`px-2 py-1 rounded-md font-mono text-[10px] font-bold cursor-pointer ${
                      currentNameset.enabled ? "bg-[#111214] text-white" : "bg-[#F3F2EE] text-[#5D5F66]"
                    }`}
                  >
                    Nameset {currentNameset.enabled ? "on" : "off"}
                  </button>
                )}
              </div>
              <RearEditionSelect
                edition={rearEdition}
                onChange={(edition) => {
                  setRearEdition(edition);
                  if (stageView !== "dual") setStageView("back");
                }}
              />
              {rearEdition === "match" && currentNameset.enabled && (
                <div className="flex gap-2">
                  <input
                    aria-label="Player name"
                    value={currentNameset.name}
                    maxLength={14}
                    onFocus={() => { if (stageView !== "dual") setStageView("back"); }}
                    onChange={(e) => updateNameset({ name: e.target.value })}
                    placeholder="PLAYER NAME"
                    className="min-w-0 flex-1 rounded-lg border border-[#DCDAD3] px-2.5 py-1.5 font-mono text-xs uppercase outline-none focus:border-[#C81018]"
                  />
                  <input
                    aria-label="Player number"
                    value={currentNameset.number}
                    maxLength={2}
                    inputMode="numeric"
                    onFocus={() => { if (stageView !== "dual") setStageView("back"); }}
                    onChange={(e) => updateNameset({ number: e.target.value.replace(/\D/g, "").slice(0, 2) })}
                    placeholder="17"
                    className="w-14 rounded-lg border border-[#DCDAD3] px-2.5 py-1.5 font-mono text-xs text-center outline-none focus:border-[#C81018]"
                  />
                </div>
              )}
              <p className="text-xs text-[#5D5F66]">
                {rearEdition === "match"
                  ? "Name and diagonal-cut numbers update across all three match backs (white on Third)."
                  : "Shop sponsors (Wifak Bank & Stil) are shown instead of the nameset."}
              </p>
            </div>

            {/* Export 2D Assets */}
            <div className="bg-[#101114] text-white rounded-2xl p-4 space-y-2.5">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
                Export Proofing Files
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={handleExportSvg}
                  className="flex items-center justify-center gap-1.5 rounded-lg bg-[#E40615] py-2 text-xs font-bold hover:bg-[#ff1b2a] transition cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  SVG Vector
                </button>
                <button
                  onClick={handleExportPng}
                  className="flex items-center justify-center gap-1.5 rounded-lg bg-white/10 border border-white/15 py-2 text-xs font-bold hover:bg-white/20 transition cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  PNG 1600px
                </button>
              </div>
              <button
                onClick={handleExportSpecJson}
                className="w-full rounded-lg border border-white/15 py-1.5 font-mono text-[11px] text-white/75 hover:text-white hover:border-white/35 transition cursor-pointer"
              >
                Download Kit Spec (.json)
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Front + Back print pack: all three kits, both panels, direct export */}
      <KitPrintPack
        colorsByKit={colorsByKit}
        layers={layers}
        params={params}
        matId={matId}
        onNotify={onNotify}
        rearEdition={rearEdition}
        onRearEditionChange={setRearEdition}
        matchNameset={matchNameset}
        onToggleMatchNameset={() => setMatchNameset((current) => ({ ...current, enabled: !current.enabled }))}
      />
    </div>
  );
}

function ParamSlider({
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (v: number) => void;
}) {
  return (
    <label className="block space-y-1.5">
      <div className="flex items-center justify-between text-[11.5px]">
        <span className="font-semibold text-[#33363C]">{label}</span>
        <span className="font-mono text-[10.5px] font-bold text-[#C81018]">{display}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="studio-range w-full"
      />
    </label>
  );
}

function AuditChip({ title, before, after }: { title: string; before: string; after: string }) {
  return (
    <div className="rounded-xl border border-[#ECEAE4] bg-[#FAF9F6] p-3 space-y-1.5">
      <div className="font-bold text-[#111214]">{title}</div>
      <div className="text-[11px] text-[#8B2B31] line-through decoration-[#C81018]/60">{before}</div>
      <div className="text-[11px] text-emerald-800 font-medium">✓ {after}</div>
    </div>
  );
}
