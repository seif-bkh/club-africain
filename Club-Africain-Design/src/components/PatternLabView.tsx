import { useMemo, useState } from "react";
import { CheckCircle2, ExternalLink, RotateCcw, XCircle } from "lucide-react";
import { KITS_2627, OFFICIAL_ASSETS, type KitColorOverrides, type KitId } from "../lib/kits";
import {
  buildDistressedHoop,
  JACQUARD_RECTS,
  JACQUARD_TILE_SIZE,
} from "../lib/organicPatterns";
import {
  BACK_MANE_H,
  BACK_MANE_W,
  FRONT_LION_H,
  FRONT_LION_W,
  LION_METRICS,
} from "../lib/sleeveLionMath";
import { JerseyFlatLay, type JerseyPatternParams } from "./JerseyFlatLay";
import {
  sleeveLionInksFor,
  SleeveLionVector,
  type LionLayerFilter,
} from "./SleeveLionArt";
import { REFERENCE_TONAL_ART, TonalArt, TonalArtDefs, tonalInksFor } from "./TonalArt";

interface Props {
  colorsByKit: Record<KitId, KitColorOverrides>;
  params: JerseyPatternParams;
  onParamChange: (key: keyof JerseyPatternParams, value: number) => void;
  onResetParams: () => void;
}

const JACQUARD_BASES = [
  { id: "white", label: "Home White", bg: "#F7F6F3", dark: false },
  { id: "red", label: "Home Scarlet", bg: "#C81018", dark: true },
  { id: "silver", label: "Away Silver", bg: "#C6CAD0", dark: false },
  { id: "slate", label: "Away Slate", bg: "#585C64", dark: true },
  { id: "black", label: "Third Obsidian", bg: "#101214", dark: true },
] as const;

export function PatternLabView({
  colorsByKit,
  params,
  onParamChange,
  onResetParams,
}: Props) {
  const [hoopMode, setHoopMode] = useState<"home" | "away">("home");
  const [jacqBase, setJacqBase] = useState<(typeof JACQUARD_BASES)[number]["id"]>("white");
  const [artWireframe, setArtWireframe] = useState(false);
  const [sleeveMode, setSleeveMode] = useState<"home" | "away">("away");
  const [sleeveSide, setSleeveSide] = useState<"front" | "back">("front");
  const [sleeveLayer, setSleeveLayer] = useState<LionLayerFilter>("both");
  const [lionWireframe, setLionWireframe] = useState(false);

  const hoopColors = colorsByKit[hoopMode];
  const band1 = useMemo(
    () =>
      buildDistressedHoop(0, 620, 28, 96, {
        variant: 1,
        amplitude: params.brushAmplitude,
        fleckDensity: params.fleckDensity,
      }),
    [params.brushAmplitude, params.fleckDensity]
  );
  const band2 = useMemo(
    () =>
      buildDistressedHoop(0, 620, 142, 210, {
        variant: 2,
        amplitude: params.brushAmplitude,
        fleckDensity: params.fleckDensity,
      }),
    [params.brushAmplitude, params.fleckDensity]
  );

  const activeJacq = JACQUARD_BASES.find((b) => b.id === jacqBase) ?? JACQUARD_BASES[0];
  const sleeveColors = colorsByKit[sleeveMode];
  const thirdColors = colorsByKit.third;
  // Identical composition to the jersey torso, so the lab previews the production print at true scale.
  const labInks = tonalInksFor(thirdColors);
  const labStrength = Math.min(1.6, Math.max(0.45, params.tonalContrast)) / 1.15;

  return (
    <div className="space-y-7">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#C81018] uppercase">
            Phase 01 · Non-Linear Textile Geometry
          </div>
          <h1 className="mt-1 font-display font-black text-3xl sm:text-4xl tracking-tight">
            Organic Details & Pattern Lab
          </h1>
          <p className="mt-1 text-sm text-[#5D5F66] max-w-2xl">
            Real match shirts aren&apos;t built from ruler-straight rectangles. Experiment on the
            four organic 2026/27 surface systems below — every slider stays synced live with the 2D
            kit flat-lays in Tab 01.
          </p>
        </div>

        <button
          onClick={onResetParams}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8D6CF] bg-white px-3.5 py-2 text-xs font-bold hover:border-[#111214] transition self-start lg:self-auto cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset Pattern Defaults
        </button>
      </div>

      {/* ================= 01. DISTRESSED BRUSH-STROKE HOOPS ================= */}
      <section className="bg-white rounded-2xl border border-[#E2E0DA] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="font-mono text-[10.5px] font-bold text-[#C81018] uppercase tracking-wider">
              Pattern 01 · Home & Away Cerclé Hoops
            </div>
            <h2 className="font-display font-black text-2xl mt-0.5">
              Optically Traced Brush-Stroke Edges
            </h2>
            <p className="text-xs sm:text-sm text-[#5D5F66] max-w-2xl mt-1">
              Rather than drawing straight lines or sine waves, the upper and lower contours were
              traced directly across <span className="font-mono text-xs">DSC00113.jpg</span> (160
              samples per hoop edge) and paired with ~42° slanted dry-brush tears and detached ink
              flecks.
            </p>
          </div>
          <div className="flex items-center gap-1 bg-[#F3F2EE] p-1 rounded-lg">
            <button
              onClick={() => setHoopMode("home")}
              className={`px-3 py-1.5 rounded-md text-xs font-bold cursor-pointer ${
                hoopMode === "home" ? "bg-[#C81018] text-white" : "text-[#5D5F66]"
              }`}
            >
              Home Scarlet
            </button>
            <button
              onClick={() => setHoopMode("away")}
              className={`px-3 py-1.5 rounded-md text-xs font-bold cursor-pointer ${
                hoopMode === "away" ? "bg-[#585C64] text-white" : "text-[#5D5F66]"
              }`}
            >
              Away Slate
            </button>
          </div>
        </div>

        {/* 3-Column Visual Proof */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Macro photo */}
          <div className="space-y-2">
            <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#111214]">
              A · Real Fabric Macro (DSC00113.jpg)
            </div>
            <div className="aspect-[16/9] rounded-xl overflow-hidden border border-[#DCDAD3] bg-black">
              <img
                src={OFFICIAL_ASSETS.homeMacroHoopRef}
                alt="Official Club Africain 26/27 distressed red hoop macro"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-[11px] text-[#5D5F66]">
              Direct official photography showing jagged bristle splits, diagonal dry-brush cuts, and
              subtle uneven vertical swell.
            </p>
          </div>

          {/* Live traced vector */}
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700">
              <CheckCircle2 className="w-3.5 h-3.5" /> B · Our Live Traced Vector
            </div>
            <div className="aspect-[16/9] rounded-xl overflow-hidden border-2 border-emerald-500/40">
              <svg viewBox="0 0 620 240" className="w-full h-full block" preserveAspectRatio="xMidYMid slice">
                <rect width="620" height="240" fill={hoopColors.secondary} />
                {[band1, band2].map((b, i) => (
                  <g key={i}>
                    <path d={b.mainPath} fill={hoopColors.primary} />
                    {b.flecksPath && <path d={b.flecksPath} fill={hoopColors.primary} />}
                    {b.notchesPath && <path d={b.notchesPath} fill={hoopColors.secondary} />}
                  </g>
                ))}
              </svg>
            </div>
            <p className="text-[11px] text-emerald-800">
              Live vector path — adjusts in real time on both Home & Away 2D flat-lays.
            </p>
          </div>

          {/* Rejected straight lines */}
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#C81018]">
              <XCircle className="w-3.5 h-3.5" /> C · Naive Straight Line (Rejected)
            </div>
            <div className="aspect-[16/9] rounded-xl overflow-hidden border-2 border-[#E40615]/30 opacity-85">
              <svg viewBox="0 0 620 240" className="w-full h-full block" preserveAspectRatio="xMidYMid slice">
                <rect width="620" height="240" fill={hoopColors.secondary} />
                <rect x="0" y="28" width="620" height="68" fill={hoopColors.primary} />
                <rect x="0" y="142" width="620" height="68" fill={hoopColors.primary} />
              </svg>
            </div>
            <p className="text-[11px] text-[#8B1A22]">
              What our earlier version drew — lifeless horizontal rectangles that lost all 26/27 character.
            </p>
          </div>
        </div>

        {/* Live Brush Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-3 border-t border-[#ECEAE4]">
          <label className="space-y-1.5">
            <div className="flex justify-between text-xs font-semibold">
              <span>Brush Edge Amplitude (0% = straight line)</span>
              <span className="font-mono text-[#C81018] font-bold">
                {Math.round(params.brushAmplitude * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={1.8}
              step={0.05}
              value={params.brushAmplitude}
              onChange={(e) => onParamChange("brushAmplitude", parseFloat(e.target.value))}
              className="studio-range w-full"
            />
          </label>
          <label className="space-y-1.5">
            <div className="flex justify-between text-xs font-semibold">
              <span>Slanted Tears & Ink Fleck Density</span>
              <span className="font-mono text-[#C81018] font-bold">
                {Math.round(params.fleckDensity * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={1.6}
              step={0.05}
              value={params.fleckDensity}
              onChange={(e) => onParamChange("fleckDensity", parseFloat(e.target.value))}
              className="studio-range w-full"
            />
          </label>
        </div>
      </section>

      {/* ================= 02. PHOTO-FITTED ORNAMENT (THIRD KIT) ================= */}
      <section className="bg-white rounded-2xl border border-[#E2E0DA] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="font-mono text-[10.5px] font-bold text-[#C81018] uppercase tracking-wider">
              Pattern 02 · Third Noir 26/27 (Front, Back & Raglan Sleeves)
            </div>
            <h2 className="font-display font-black text-2xl mt-0.5">
              One photographed knot. A fitted geometric repeat.
            </h2>
            <p className="text-xs sm:text-sm text-[#5D5F66] max-w-2xl mt-1">
              The linked photo shows paired, thick hooked bands that thread through a large open loop.
              Smaller triangular cuts and broken arc fragments sit inside the knot; fine vertical weave
              runs underneath. No font and no invented random symbols: the visible contour is fitted
              with cubic curves, then repeated with a small warp across the FRONT panel and raglan sleeves only — the back stays clean.
            </p>
          </div>
          <button
            onClick={() => setArtWireframe((w) => !w)}
            className={`px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer transition ${
              artWireframe
                ? "border-sky-600 bg-sky-50 text-sky-800"
                : "border-[#DCDAD3] text-[#4A4C54] hover:text-[#111214]"
            }`}
          >
            {artWireframe ? "Shape Outlines: ON" : "Inspect Shape Outlines"}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 items-start">
          <figure className="space-y-2">
            <figcaption className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#111214]">
              A · Exact linked photograph
            </figcaption>
            <div className="w-full max-w-[269px] aspect-[313/488] rounded-xl overflow-hidden border border-[#DCDAD3] bg-black">
              <img
                src={OFFICIAL_ASSETS.thirdFootyDetailRef}
                alt="Third jersey: interlocking tonal scrolls and angular cut-outs from the linked photo"
                className="w-full h-full object-cover scale-[1.13]"
              />
            </div>
            <a
              href="https://www.footyheadlines.com/static/img/post/2026/10/04/QEjBHZNURcaqlWh/club-africain-26-27-third-kit-released.jpg?s=800"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[10px] text-[#5D5F66] hover:text-[#C81018]"
            >
              View linked original <ExternalLink className="w-3 h-3" />
            </a>
          </figure>

          <figure className="space-y-2">
            <figcaption className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700">
              B · Same contour, fitted in cubic curves
            </figcaption>
            <div className="w-full max-w-[269px] aspect-[313/488] rounded-xl overflow-hidden border border-[#22252A]">
              <svg viewBox="0 0 313 488" className="w-full h-full block">
                <defs>
                  <TonalArtDefs prefix="lab-third-source" inks={labInks} outline={artWireframe ? "#F43F5E" : null} />
                </defs>
                <rect x="0" y="0" width="313" height="488" fill={thirdColors.primary} />
                <TonalArt prefix="lab-third-source" items={REFERENCE_TONAL_ART} inks={labInks} strength={labStrength} outline={artWireframe ? "#F43F5E" : null} />
              </svg>
            </div>
            <p className="text-[11px] text-[#5D5F66]">313 × 488 px crop · 36% coverage · 7–20 px bands · 0.90 silhouette overlap</p>
          </figure>

          <figure className="space-y-2 sm:col-span-2 xl:col-span-1">
            <figcaption className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#111214]">
              C · Fitted motif on the front panel
            </figcaption>
            <div className="w-full max-w-[394px] aspect-[600/640] rounded-xl overflow-hidden border border-[#22252A] bg-[#17191B] flex items-center justify-center">
              <JerseyFlatLay
                kit={KITS_2627[2]}
                side="front"
                colors={thirdColors}
                params={params}
                showShadow={false}
                className="w-full h-full"
              />
            </div>
            <p className="text-[11px] text-[#5D5F66]">Front torso + both raglan sleeves. The rear view carries no motif.</p>
          </figure>
        </div>

        <div className="rounded-xl border border-[#E5E4DF] bg-[#F6F5F1] px-4 py-3 space-y-1.5">
          <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#C81018]">Construction rule</div>
          <p className="font-mono text-[11px] leading-relaxed text-[#42454C] break-words">
            Cubic B(t) = (1-t)^3 P0 + 3(1-t)^2 t (P0+T0) + 3(1-t)t^2 (P1-T1) + t^3 P1
          </p>
          <p className="font-mono text-[11px] leading-relaxed text-[#42454C] break-words">
            T_i = cornerClamp_i (P_(i+1) - P_(i-1)) / 6; repeat L_(i,j) = (i * pitchX + stagger_j, j * pitchY)
          </p>
          <p className="text-[11px] leading-relaxed text-[#5D5F66]">
            Tangents T are fitted from neighbouring contour points, but clamped at sharp cuts.
            Repeats follow a staggered two-dimensional lattice with a maximum 4.2 px sinusoidal warp;
            a 10% edge feather removes rectangular tile seams.
          </p>
        </div>

        <label className="block space-y-1.5 pt-2 border-t border-[#ECEAE4] max-w-md">
          <div className="flex justify-between text-xs font-semibold">
            <span>Tonal Artwork Contrast (0.6× quiet → 3.2× inspection)</span>
            <span className="font-mono text-[#C81018] font-bold">
              {params.tonalContrast.toFixed(2)}×
            </span>
          </div>
          <input
            type="range"
            min={0.6}
            max={3.2}
            step={0.05}
            value={params.tonalContrast}
            onChange={(e) => onParamChange("tonalContrast", parseFloat(e.target.value))}
            className="studio-range w-full"
          />
        </label>
      </section>

      {/* ================= 03. PHOTO-FITTED LION SHOULDER (HOME & AWAY) ================= */}
      <section className="bg-white rounded-2xl border border-[#E2E0DA] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="font-mono text-[10.5px] font-bold text-[#C81018] uppercase tracking-wider">
              Pattern 03 · Home &amp; Away Shoulder Motif (Patron de Manche)
            </div>
            <h2 className="font-display font-black text-2xl mt-0.5">
              Photo-fitted lion shadow — head (front) &amp; mane (back).
            </h2>
            <p className="text-xs sm:text-sm text-[#5D5F66] max-w-2xl mt-1">
              Refetched directly from the dead-flat studio product shots on{" "}
              <span className="font-mono text-xs">clubafricain.com/shop</span>. Each front sleeve
              carries a 3-tone posterized lion head facing inward toward the chest seam (eye, furrowed
              brow, whisker pad with 3 rows of follicle dots, jaw shadow &amp; shoulder mane), while
              the rear sleeve carries long jagged flowing mane locks (<span className="font-mono text-xs">4.jpg</span>).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 bg-[#F3F2EE] p-1 rounded-lg">
              <button
                onClick={() => setSleeveMode("home")}
                className={`px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer ${
                  sleeveMode === "home" ? "bg-[#C81018] text-white" : "text-[#5D5F66]"
                }`}
              >
                Home Scarlet
              </button>
              <button
                onClick={() => setSleeveMode("away")}
                className={`px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer ${
                  sleeveMode === "away" ? "bg-[#585C64] text-white" : "text-[#5D5F66]"
                }`}
              >
                Away Slate
              </button>
            </div>
            <div className="flex items-center gap-1 bg-[#F3F2EE] p-1 rounded-lg">
              <button
                onClick={() => setSleeveSide("front")}
                className={`px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer ${
                  sleeveSide === "front" ? "bg-[#111214] text-white" : "text-[#5D5F66]"
                }`}
              >
                Front Lion
              </button>
              <button
                onClick={() => setSleeveSide("back")}
                className={`px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer ${
                  sleeveSide === "back" ? "bg-[#111214] text-white" : "text-[#5D5F66]"
                }`}
              >
                Back Mane
              </button>
            </div>
            <button
              onClick={() => setLionWireframe((w) => !w)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer transition ${
                lionWireframe
                  ? "border-sky-600 bg-sky-50 text-sky-800"
                  : "border-[#DCDAD3] text-[#4A4C54] hover:text-[#111214]"
              }`}
            >
              {lionWireframe ? "Shape Outlines: ON" : "Inspect Shape Outlines"}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 items-start">
          {/* A · Refetched official photo */}
          <figure className="space-y-2">
            <figcaption className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#111214]">
              A · Official shop photo ({sleeveSide === "front" ? "flat-lay" : "4.jpg back"})
            </figcaption>
            <div className="aspect-[170/180] max-h-[340px] rounded-xl overflow-hidden border border-[#DCDAD3] bg-[#EAE9E4] flex items-center justify-center">
              <img
                src={
                  sleeveSide === "back"
                    ? OFFICIAL_ASSETS.awayBackManeRef
                    : sleeveMode === "home"
                    ? OFFICIAL_ASSETS.homeFlatlayLionRef
                    : OFFICIAL_ASSETS.awayFlatlayLionRef
                }
                alt={`Official Club Africain 26/27 ${sleeveMode} ${sleeveSide} lion shoulder photo`}
                className={`w-full h-full ${sleeveSide === "back" ? "object-contain bg-[#201113]" : "object-cover"}`}
              />
            </div>
            <p className="text-[11px] text-[#5D5F66]">
              {sleeveSide === "front"
                ? "Neutral white-ground studio flat-lay (no wrinkles or red bounce)."
                : "Adult rear sleeve (red studio bounce cancelled via G/B luma)."}
            </p>
          </figure>

          {/* B · Same contour fitted in cubic Bezier curves */}
          <figure className="space-y-2">
            <figcaption className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700">
              B · Same 3-plate contour, fitted in cubic curves
            </figcaption>
            <div
              className={`aspect-[170/180] max-h-[340px] rounded-xl overflow-hidden border border-[#DCDAD3] flex items-center justify-center ${
                lionWireframe ? "bg-[#0F1115]" : "bg-[#E8E7E2] mat-grid-light"
              }`}
            >
              <svg
                viewBox={
                  sleeveSide === "front"
                    ? `0 0 ${FRONT_LION_W} ${FRONT_LION_H}`
                    : `0 0 ${BACK_MANE_W} ${BACK_MANE_H}`
                }
                className="w-full h-full block"
              >
                <SleeveLionVector
                  variant={sleeveSide}
                  inks={sleeveLionInksFor(sleeveMode, sleeveColors)}
                  layerFilter={sleeveLayer}
                  outline={lionWireframe ? "#F43F5E" : null}
                  includeBase={!lionWireframe}
                  includeFibers={!lionWireframe}
                />
              </svg>
            </div>
            <p className="text-[11px] text-[#5D5F66]">
              {sleeveSide === "front"
                ? `${LION_METRICS.frontDarkCount} shadow + ${LION_METRICS.frontLightCount} highlight contours · 0.88 IoU · L 63/111/177`
                : `${LION_METRICS.backDarkCount} shadow + ${LION_METRICS.backLightCount} highlight contours · 0.83 IoU (G/B channel)`}
            </p>
          </figure>

          {/* C · Applied on actual flat-lay sleeve */}
          <figure className="space-y-2 sm:col-span-2 xl:col-span-1">
            <figcaption className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#111214]">
              C · Affine-registered on flat-lay sleeve
            </figcaption>
            <div className="aspect-[170/180] max-h-[340px] rounded-xl overflow-hidden border border-[#DCDAD3] bg-[#E5E5E0] mat-grid-light flex items-center justify-center">
              <JerseyFlatLay
                kit={sleeveMode === "home" ? KITS_2627[0] : KITS_2627[1]}
                side={sleeveSide}
                colors={sleeveColors}
                params={params}
                viewBoxOverride="22 98 178 190"
                showShadow={false}
                className="w-full h-full"
              />
            </div>
            <p className="text-[11px] text-[#5D5F66]">
              Mirrored symmetrically onto the opposite shoulder across x = 300.
            </p>
          </figure>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#ECEAE4]">
          <div className="rounded-lg bg-[#F6F5F1] border border-[#E5E4DF] px-3 py-2 font-mono text-[10.5px] text-[#42454C]">
            Trimodal peaks: front <span className="font-bold">[64–71 | 112–119 | 168–175]</span>, valleys{" "}
            <span className="font-bold">88 &amp; 145</span> · back G/B valleys{" "}
            <span className="font-bold">84 &amp; 134</span> · 3-point affine seam matrix M
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[11.5px] text-[#5D5F66]">Isolate plate:</span>
            <div className="flex gap-1">
              {(["both", "dark", "light"] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setSleeveLayer(mode)}
                  className={`px-2.5 py-1 rounded-md font-mono text-[10px] font-bold uppercase cursor-pointer ${
                    sleeveLayer === mode
                      ? "bg-[#111214] text-white"
                      : "bg-[#F3F2EE] text-[#5D5F66]"
                  }`}
                >
                  {mode === "both" ? "All 3 Plates" : mode === "dark" ? "Shadow Ink" : "Highlight Fur"}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= 04. JACQUARD KNIT ================= */}
      <div className="grid grid-cols-1 gap-6">
        {/* 04. Vertical-Bar Engineered Jacquard */}
        <section className="bg-white rounded-2xl border border-[#E2E0DA] p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <div className="font-mono text-[10.5px] font-bold text-[#C81018] uppercase tracking-wider">
                Pattern 04 · Base Polyester Weave
              </div>
              <h2 className="font-display font-black text-xl mt-0.5">
                Vertical-Bar Jacquard Knit
              </h2>
            </div>
            <div className="flex items-center gap-1">
              {JACQUARD_BASES.map((b) => (
                <button
                  key={b.id}
                  onClick={() => setJacqBase(b.id)}
                  title={b.label}
                  className={`w-6 h-6 rounded-full border-2 cursor-pointer transition ${
                    jacqBase === b.id ? "border-[#C81018] scale-110" : "border-black/15"
                  }`}
                  style={{ backgroundColor: b.bg }}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="font-mono text-[9.5px] uppercase text-[#5D5F66] mb-1">
                Macro (DSC00017.jpg)
              </div>
              <div className="aspect-square rounded-xl overflow-hidden border border-[#DCDAD3]">
                <img
                  src={OFFICIAL_ASSETS.homeMacroStilRef}
                  alt="Official vertical-bar jacquard knit and Stil macro"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div>
              <div className="font-mono text-[9.5px] uppercase text-emerald-700 font-bold mb-1">
                Magnified Vector Weave ({activeJacq.label})
              </div>
              <div className="aspect-square rounded-xl overflow-hidden border border-[#DCDAD3]">
                <svg viewBox="0 0 144 144" className="w-full h-full block">
                  <defs>
                    <pattern
                      id="lab-jacq"
                      width={JACQUARD_TILE_SIZE}
                      height={JACQUARD_TILE_SIZE}
                      patternUnits="userSpaceOnUse"
                    >
                      {JACQUARD_RECTS.map((r, i) => (
                        <g key={i}>
                          <rect
                            x={r.x}
                            y={r.y}
                            width={r.w}
                            height={r.h}
                            rx={0.4}
                            fill="#000000"
                            opacity={r.op * Math.min(0.45, 0.22 * params.jacquardStrength)}
                          />
                          <rect
                            x={r.x + 1.1}
                            y={r.y}
                            width={0.65}
                            height={r.h}
                            fill="#FFFFFF"
                            opacity={r.op * (activeJacq.dark ? 0.16 : 0.35) * params.jacquardStrength}
                          />
                        </g>
                      ))}
                    </pattern>
                  </defs>
                  <rect width="144" height="144" fill={activeJacq.bg} />
                  <rect width="144" height="144" fill="url(#lab-jacq)" />
                </svg>
              </div>
            </div>
          </div>

          <label className="block space-y-1.5 pt-2 border-t border-[#ECEAE4]">
            <div className="flex justify-between text-xs font-semibold">
              <span>Jacquard Weave Relief (shared across all 3 shirts)</span>
              <span className="font-mono text-[#C81018] font-bold">
                {Math.round(params.jacquardStrength * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={2.0}
              step={0.05}
              value={params.jacquardStrength}
              onChange={(e) => onParamChange("jacquardStrength", parseFloat(e.target.value))}
              className="studio-range w-full"
            />
          </label>
        </section>
      </div>

      {/* ================= ROADMAP: PHASE 1 → PHASE 3 ================= */}
      <div className="rounded-2xl bg-[#101114] text-white p-5 sm:p-6">
        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/50 mb-3">
          Studio Strategy Roadmap
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <RoadmapStep
            step="PHASE 01"
            status="ACTIVE"
            title="Crest, True Colors & 2D Details"
            text="Old 3D models cleared. Validate the silver-star vector crest, true 26/27 Kelme palettes (Home red, Away two-tone grey, Third black), brush-stroke hoops, feline sleeves, and tonal ornamental graphics."
            active
          />
          <RoadmapStep
            step="PHASE 02"
            status="NEXT"
            title="Pattern-Piece UV Texture Atlas"
            text="Bake approved high-res 2048×2048 front, back, left sleeve, right sleeve, collar, and normal/roughness jacquard maps straight from these vector layers."
          />
          <RoadmapStep
            step="PHASE 03"
            status="PLANNED"
            title="Rebuilt 3D Garment Mesh"
            text="Return to 3D with proper cloth drape, sculpted collar/polo geometry, and clean UV unwrapping so zero badges stretch or distort."
          />
        </div>
      </div>
    </div>
  );
}

function RoadmapStep({
  step,
  status,
  title,
  text,
  active,
}: {
  step: string;
  status: string;
  title: string;
  text: string;
  active?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border p-4 ${
        active
          ? "border-[#E40615]/60 bg-[#E40615]/10"
          : "border-white/10 bg-white/[0.03] opacity-75"
      }`}
    >
      <div className="flex items-center justify-between font-mono text-[10px] mb-1.5">
        <span className={active ? "text-[#FF6B74] font-bold" : "text-white/50"}>{step}</span>
        <span
          className={`px-2 py-0.5 rounded-full font-bold ${
            active ? "bg-[#E40615] text-white" : "bg-white/10 text-white/60"
          }`}
        >
          {status}
        </span>
      </div>
      <div className="font-display font-bold text-sm">{title}</div>
      <p className="text-xs text-white/60 leading-relaxed mt-1">{text}</p>
    </div>
  );
}
