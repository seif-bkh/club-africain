import { useRef, useState } from "react";
import {
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  Grid3X3,
  RotateCcw,
  XCircle,
} from "lucide-react";
import {
  ALL_CREST_LAYERS_ON,
  ClubAfricainCrest,
  LegacyInvertedCrest,
  type CrestLayerKey,
  type CrestLayerVisibility,
} from "./ClubAfricainCrest";
import { OFFICIAL_ASSETS } from "../lib/kits";
import { exportSvgElementAsPng, exportSvgElementAsSvg } from "../lib/colorMath";

interface CrestPreset {
  id: string;
  label: string;
  desc: string;
  red: string;
  white: string;
  starColor: string;
  metallicStar: boolean;
  siliconRelief: boolean;
  showOuterDieCut: boolean;
}

const PRESETS: CrestPreset[] = [
  {
    id: "match-tpu",
    label: "Match-Shirt Silicon",
    desc: "Calibrated to 26/27 Kelme raised TPU chest badge (#C81018)",
    red: "#C81018",
    white: "#FFFFFF",
    starColor: "#B4BCBA",
    metallicStar: true,
    siliconRelief: true,
    showOuterDieCut: true,
  },
  {
    id: "brand-vec",
    label: "Official Vector",
    desc: "Primary flat identity standard (#E40615 · PMS 485 C)",
    red: "#E40615",
    white: "#FFFFFF",
    starColor: "#B4BCBA",
    metallicStar: false,
    siliconRelief: false,
    showOuterDieCut: true,
  },
  {
    id: "web-badge",
    label: "Web Site PNG",
    desc: "Raw pixel match to clubafricain.com/ca-crest.png (#FF2E17)",
    red: "#FF2E17",
    white: "#FFFFFF",
    starColor: "#BAC4C2",
    metallicStar: false,
    siliconRelief: false,
    showOuterDieCut: true,
  },
  {
    id: "mono-white",
    label: "Mono White",
    desc: "Knockout white print variant for dark apparel",
    red: "#111214",
    white: "#FFFFFF",
    starColor: "#FFFFFF",
    metallicStar: false,
    siliconRelief: false,
    showOuterDieCut: true,
  },
  {
    id: "mono-ink",
    label: "Archival Ink",
    desc: "Monochrome deep carbon stamp for technical packs",
    red: "#151619",
    white: "#F7F6F2",
    starColor: "#5D6068",
    metallicStar: false,
    siliconRelief: false,
    showOuterDieCut: true,
  },
];

const CREST_MATS = [
  { id: "d65", label: "D65", cls: "mat-grid-light", bg: "#E5E5E0" },
  { id: "alpha", label: "Alpha", cls: "checker-alpha", bg: "#FFFFFF" },
  { id: "dark", label: "Third Black", cls: "mat-grid-dark", bg: "#101214" },
  { id: "home", label: "Home Red", cls: "mat-grid-dark", bg: "#A90C13" },
  { id: "away", label: "Away Silver", cls: "mat-grid-light", bg: "#C6CAD0" },
] as const;

const LAYERS: { key: CrestLayerKey; code: string; name: string; note: string }[] = [
  {
    key: "star",
    code: "L11",
    name: "Metallic Silver Star (★)",
    note: "5-pointed championship star centered 30u above top arch",
  },
  {
    key: "arabicText",
    code: "L10",
    name: "النادي الإفريقي Calligraphy",
    note: "White script with hamza below alif (إ) & curved diacritics",
  },
  {
    key: "monogramALeg",
    code: "L09",
    name: "CA Weave · A Left Leg",
    note: "Crosses OVER the lower arc of 'C' (basket-weave top)",
  },
  {
    key: "monogramC",
    code: "L08",
    name: "CA Weave · Crescent 'C'",
    note: "Crosses OVER top of 'A' and OVER lower-right leg of 'A'",
  },
  {
    key: "monogramA",
    code: "L07",
    name: "CA Weave · A Main Trunk",
    note: "Sharp pointed apex extending up into the top red stripe",
  },
  {
    key: "year1920",
    code: "L06",
    name: "Foundation Year 1920",
    note: "Bold classic serif in RED on arched white band",
  },
  {
    key: "topRibbon",
    code: "L05",
    name: "Arched Ribbon & Tails",
    note: "Solid red curved banner with folded triangular return tabs",
  },
  {
    key: "stripes",
    code: "L04",
    name: "6 Horizontal Hoops",
    note: "3 red + 3 white alternating stripes (red-first, white tip)",
  },
  {
    key: "shieldFrame",
    code: "L03",
    name: "Outer Red Shield Frame",
    note: "Curved flared sides sweeping smoothly to pointed base",
  },
  {
    key: "innerField",
    code: "L02",
    name: "Inner White Shield Field",
    note: "Separates outer border from ribbon and lower hoops",
  },
  {
    key: "outerDieCut",
    code: "L01",
    name: "Outer Die-Cut Keyline",
    note: "White halo border so the crest stays sharp on red/black kits",
  },
];

export function CrestLabView({ onNotify }: { onNotify: (msg: string) => void }) {
  const [presetId, setPresetId] = useState("match-tpu");
  const [red, setRed] = useState("#C81018");
  const [white, setWhite] = useState("#FFFFFF");
  const [starColor, setStarColor] = useState("#B4BCBA");
  const [metallicStar, setMetallicStar] = useState(true);
  const [showStar, setShowStar] = useState(true);
  const [siliconRelief, setSiliconRelief] = useState(true);
  const [showGrid, setShowGrid] = useState(false);
  const [matId, setMatId] = useState<(typeof CREST_MATS)[number]["id"]>("d65");
  const [layers, setLayers] = useState<CrestLayerVisibility>(ALL_CREST_LAYERS_ON);
  const [hoverLayer, setHoverLayer] = useState<CrestLayerKey | null>(null);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const mat = CREST_MATS.find((m) => m.id === matId) ?? CREST_MATS[0];

  const applyPreset = (p: CrestPreset) => {
    setPresetId(p.id);
    setRed(p.red);
    setWhite(p.white);
    setStarColor(p.starColor);
    setMetallicStar(p.metallicStar);
    setSiliconRelief(p.siliconRelief);
    setLayers((prev) => ({ ...prev, outerDieCut: p.showOuterDieCut }));
  };

  const toggleLayer = (key: CrestLayerKey) => {
    if (key === "star") {
      setShowStar((s) => !s);
      setLayers((l) => ({ ...l, star: !l.star }));
      return;
    }
    setLayers((l) => ({ ...l, [key]: !l[key] }));
  };

  const resetAll = () => {
    applyPreset(PRESETS[0]);
    setShowStar(true);
    setLayers(ALL_CREST_LAYERS_ON);
    setHoverLayer(null);
    setShowGrid(false);
  };

  const exportSvg = () => {
    if (!svgRef.current) return;
    const prevGrid = showGrid;
    if (prevGrid) setShowGrid(false);
    setTimeout(() => {
      if (svgRef.current) {
        exportSvgElementAsSvg(
          svgRef.current,
          `club-africain-crest-1920${showStar ? "-star" : ""}.svg`
        );
        onNotify("Exported authentic Club Africain crest (.svg)");
      }
      if (prevGrid) setShowGrid(true);
    }, 30);
  };

  const exportPng = async () => {
    if (!svgRef.current) return;
    try {
      await exportSvgElementAsPng(
        svgRef.current,
        `club-africain-crest-1920${showStar ? "-star" : ""}-1400px.png`,
        1400
      );
      onNotify("Exported transparent 1400px crest (.png)");
    } catch {
      onNotify("PNG export failed.");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#C81018] uppercase">
          Phase 01 · Official Emblem Verification
        </div>
        <h1 className="mt-1 font-display font-black text-3xl sm:text-4xl tracking-tight">
          Club Africain Crest Atelier
        </h1>
        <p className="mt-1 text-sm text-[#5D5F66] max-w-2xl">
          Rebuilt cleanly with exact vector geometry, the real red arched ribbon & white Arabic
          calligraphy (<span className="font-arabic font-bold text-[#111214]">النادي الإفريقي</span>),
          bold serif <span className="font-mono font-bold text-[#111214]">1920</span>, red-first
          horizontal hoops, true 3-layer basket-weave <span className="font-bold text-[#111214]">CA</span>{" "}
          interlocking, outer white die-cut keyline, and the{" "}
          <span className="font-bold text-[#111214]">metallic silver 5-pointed star</span>.
        </p>
      </div>

      {/* Main Split: Large Vector Stage + 11-Layer Semantic Stack */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_390px] gap-6 items-start">
        <div className="space-y-4">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-xl border border-[#E2E0DA] px-4 py-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              {PRESETS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => applyPreset(p)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                    presetId === p.id
                      ? "bg-[#111214] text-white"
                      : "bg-[#F3F2EE] text-[#4A4C54] hover:text-[#111214]"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowGrid((g) => !g)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-bold transition cursor-pointer ${
                  showGrid
                    ? "border-sky-600 bg-sky-50 text-sky-800"
                    : "border-[#DCDAD3] text-[#5D5F66] hover:text-[#111214]"
                }`}
              >
                <Grid3X3 className="w-3.5 h-3.5" />
                Construction Grid
              </button>
              <div className="flex items-center gap-1 pl-1 border-l border-[#E2E0DA]">
                {CREST_MATS.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setMatId(m.id)}
                    title={m.label}
                    className={`w-6 h-6 rounded-full border-2 cursor-pointer transition ${
                      m.id === "alpha" ? "checker-alpha" : ""
                    } ${matId === m.id ? "border-[#C81018] scale-110" : "border-black/15"}`}
                    style={m.id === "alpha" ? undefined : { backgroundColor: m.bg }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Oversized Vector Stage */}
          <div
            className={`relative rounded-2xl border border-[#DCDAD3] min-h-[500px] sm:min-h-[560px] flex items-center justify-center p-8 sm:p-12 transition-colors ${mat.cls}`}
            style={{ backgroundColor: mat.bg }}
          >
            <ClubAfricainCrest
              ref={svgRef}
              red={red}
              white={white}
              starColor={starColor}
              metallicStar={metallicStar}
              showStar={showStar}
              siliconRelief={siliconRelief}
              showGrid={showGrid}
              layers={layers}
              highlightLayer={hoverLayer}
              className="w-full max-w-[330px] sm:max-w-[370px] h-auto select-none"
            />

            {/* Dimensions footer badge */}
            <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
              <span
                className={`px-2.5 py-1 rounded-md ${
                  mat.id === "dark" || mat.id === "home"
                    ? "bg-black/45 text-white/75"
                    : "bg-white/85 text-[#33363C] border border-black/10"
                }`}
              >
                VIEWBOX: {showStar ? "0 0 700 1054 (1 : 1.506)" : "0 0 700 880 (1 : 1.257)"}
              </span>
              {hoverLayer && (
                <span className="px-2.5 py-1 rounded-md bg-[#111214] text-white font-bold">
                  SOLO LAYER: {LAYERS.find((l) => l.key === hoverLayer)?.name}
                </span>
              )}
              <span
                className={`px-2.5 py-1 rounded-md ${
                  mat.id === "dark" || mat.id === "home"
                    ? "bg-black/45 text-white/75"
                    : "bg-white/85 text-[#33363C] border border-black/10"
                }`}
              >
                RED {red} · WHITE {white} · STAR {starColor}
              </span>
            </div>
          </div>

          {/* 4-Way Ground-Truth Photo & Bug Audit Strip */}
          <div className="bg-white rounded-2xl border border-[#E2E0DA] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display font-black text-lg">
                4-Way Ground-Truth Verification
              </h2>
              <span className="font-mono text-[10.5px] text-[#5D5F66]">
                Hover the layer stack to compare curves directly against real photography
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
              {/* 1. Live rebuilt vector */}
              <div className="rounded-xl border-2 border-emerald-500/40 bg-[#FAF9F6] p-3 flex flex-col">
                <div className="flex items-center gap-1.5 text-[10.5px] font-mono font-bold text-emerald-700 mb-2">
                  <CheckCircle2 className="w-3.5 h-3.5" /> NEW VECTOR
                </div>
                <div className="aspect-square rounded-lg bg-[#E8E7E2] p-3 flex items-center justify-center">
                  <ClubAfricainCrest
                    red={red}
                    white={white}
                    starColor={starColor}
                    metallicStar={metallicStar}
                    showStar={showStar}
                    siliconRelief={siliconRelief}
                    className="h-full w-auto"
                  />
                </div>
                <p className="mt-2 text-[11px] text-[#4A4C54] leading-snug">
                  Infinite scalable SVG. Exact weave, serif 1920, white Arabic text, silver star.
                </p>
              </div>

              {/* 2. Official clubafricain.com/ca-crest.png */}
              <div className="rounded-xl border border-[#E2E0DA] bg-[#FAF9F6] p-3 flex flex-col">
                <div className="text-[10.5px] font-mono font-bold text-[#111214] mb-2">
                  OFFICIAL SITE PNG
                </div>
                <div className="aspect-square rounded-lg bg-[#E8E7E2] p-2 flex items-center justify-center">
                  <img
                    src={OFFICIAL_ASSETS.crestOfficialPng}
                    alt="Official clubafricain.com/ca-crest.png"
                    className="h-full w-auto object-contain"
                  />
                </div>
                <p className="mt-2 text-[11px] text-[#5D5F66] leading-snug">
                  Direct from <span className="font-mono text-[10px]">clubafricain.com/ca-crest.png</span> (300px raster).
                </p>
              </div>

              {/* 3. Real 26/27 shirt macro */}
              <div className="rounded-xl border border-[#E2E0DA] bg-[#FAF9F6] p-3 flex flex-col">
                <div className="text-[10.5px] font-mono font-bold text-[#111214] mb-2">
                  26/27 SHIRT MACRO
                </div>
                <div className="aspect-square rounded-lg overflow-hidden bg-black">
                  <img
                    src={OFFICIAL_ASSETS.homeMacroCrestRef}
                    alt="Physical 26/27 Kelme jersey crest macro"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="mt-2 text-[11px] text-[#5D5F66] leading-snug">
                  Raised TPU silicon badge & silver star (<span className="font-mono text-[10px]">DSC09982.jpg</span>).
                </p>
              </div>

              {/* 4. Rejected old inverted SVG */}
              <div className="rounded-xl border-2 border-[#E40615]/35 bg-red-50/40 p-3 flex flex-col">
                <div className="flex items-center gap-1.5 text-[10.5px] font-mono font-bold text-[#C81018] mb-2">
                  <XCircle className="w-3.5 h-3.5" /> OLD (REJECTED)
                </div>
                <div className="aspect-square rounded-lg bg-[#E8E7E2] p-3 flex items-center justify-center opacity-80">
                  <LegacyInvertedCrest className="h-full w-auto" />
                </div>
                <p className="mt-2 text-[10.5px] text-[#8B1A22] leading-snug">
                  Inverted white ribbon, red Arabic, sans-serif white 1920, white-first stripes, no star.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Custom Color Controls + 11-Layer Inspector + Export */}
        <aside className="space-y-4">
          {/* Custom ink & finish switches */}
          <div className="bg-white rounded-2xl border border-[#E2E0DA] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-[10.5px] font-bold uppercase tracking-wider">
                Inks & Finish
              </h3>
              <button
                onClick={resetAll}
                className="inline-flex items-center gap-1 font-mono text-[10px] text-[#C81018] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <ColorChip label="Shield Red" value={red} onChange={(v) => { setRed(v); setPresetId("custom"); }} />
              <ColorChip label="White Ink" value={white} onChange={(v) => { setWhite(v); setPresetId("custom"); }} />
              <ColorChip label="Star Tone" value={starColor} onChange={(v) => { setStarColor(v); setPresetId("custom"); }} />
            </div>

            <div className="grid grid-cols-3 gap-1.5 pt-1">
              <SmallSwitch label="Star ★" active={showStar} onClick={() => toggleLayer("star")} />
              <SmallSwitch label="Brushed" active={metallicStar} onClick={() => setMetallicStar((v) => !v)} />
              <SmallSwitch label="TPU Relief" active={siliconRelief} onClick={() => setSiliconRelief((v) => !v)} />
            </div>
          </div>

          {/* 11-Layer Semantic Breakdown */}
          <div className="bg-white rounded-2xl border border-[#E2E0DA] p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-mono text-[10.5px] font-bold uppercase tracking-wider">
                Semantic Vector Stack (11 Layers)
              </h3>
              <span className="font-mono text-[9.5px] text-[#787A82]">Hover to isolate</span>
            </div>
            <div className="space-y-1">
              {LAYERS.map((layer) => {
                const visible = layer.key === "star" ? showStar : layers[layer.key];
                const isHover = hoverLayer === layer.key;
                return (
                  <div
                    key={layer.key}
                    onMouseEnter={() => setHoverLayer(layer.key)}
                    onMouseLeave={() => setHoverLayer(null)}
                    className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg border transition ${
                      isHover
                        ? "border-[#C81018]/40 bg-[#C81018]/6"
                        : visible
                        ? "border-transparent bg-[#F6F5F1]"
                        : "border-transparent bg-transparent opacity-55"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-[9.5px] font-bold text-[#C81018]">
                          {layer.code}
                        </span>
                        <span className="text-xs font-bold text-[#111214] truncate">
                          {layer.name}
                        </span>
                      </div>
                      <div className="text-[10.5px] text-[#666870] truncate mt-0.5">
                        {layer.note}
                      </div>
                    </div>
                    <button
                      onClick={() => toggleLayer(layer.key)}
                      className="p-1 rounded hover:bg-black/5 shrink-0 cursor-pointer"
                      aria-label={`Toggle ${layer.name}`}
                    >
                      {visible ? (
                        <Eye className="w-3.5 h-3.5 text-[#111214]" />
                      ) : (
                        <EyeOff className="w-3.5 h-3.5 text-[#8A8C94]" />
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Export Crest */}
          <div className="bg-[#101114] text-white rounded-2xl p-4 space-y-2.5">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
              Export Authentic Crest
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={exportSvg}
                className="flex items-center justify-center gap-1.5 rounded-lg bg-[#E40615] py-2.5 text-xs font-bold hover:bg-[#ff1b2a] transition cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Clean .SVG
              </button>
              <button
                onClick={exportPng}
                className="flex items-center justify-center gap-1.5 rounded-lg bg-white/10 border border-white/15 py-2.5 text-xs font-bold hover:bg-white/20 transition cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                1400px .PNG
              </button>
            </div>
            <p className="font-mono text-[10px] text-white/45 leading-relaxed">
              Updated master also saved at <span className="text-white/75">public/brand/club-africain.svg</span>.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

function ColorChip({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (hex: string) => void;
}) {
  return (
    <label className="rounded-xl border border-[#E2E0DA] bg-[#FAF9F6] p-2 block cursor-pointer hover:border-[#111214] transition">
      <div className="relative h-7 w-full rounded-md border border-black/15 overflow-hidden mb-1.5">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value.toUpperCase())}
          className="absolute -inset-2 w-24 h-12 opacity-0 cursor-pointer"
        />
        <span className="block w-full h-full" style={{ backgroundColor: value }} />
      </div>
      <div className="text-[10px] font-bold text-[#111214] leading-tight">{label}</div>
      <div className="font-mono text-[9.5px] text-[#5D5F66]">{value}</div>
    </label>
  );
}

function SmallSwitch({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-lg border py-1.5 font-mono text-[10.5px] font-bold transition cursor-pointer ${
        active
          ? "border-[#111214] bg-[#111214] text-white"
          : "border-[#DCDAD3] bg-white text-[#5D5F66] hover:text-[#111214]"
      }`}
    >
      {label}
    </button>
  );
}
