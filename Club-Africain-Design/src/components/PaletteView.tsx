import { useState } from "react";
import { Check, Copy, Download, RotateCcw, SunMedium } from "lucide-react";
import {
  CORE_CLUB_SWATCHES,
  KITS_2627,
  OFFICIAL_ASSETS,
  SPONSOR_INK_SWATCHES,
  type KitColorOverrides,
  type KitId,
  type SwatchDef,
} from "../lib/kits";
import {
  analyzeHex,
  downloadTextFile,
  formaMatSnippet,
} from "../lib/colorMath";
import { JerseyFlatLay, type JerseyPatternParams } from "./JerseyFlatLay";

interface Props {
  colorsByKit: Record<KitId, KitColorOverrides>;
  onColorChange: (kitId: KitId, key: keyof KitColorOverrides, hex: string) => void;
  onResetAllColors: () => void;
  params: JerseyPatternParams;
  onOpenKit: (kitId: KitId) => void;
  onNotify: (msg: string) => void;
}

export function PaletteView({
  colorsByKit,
  onColorChange,
  onResetAllColors,
  params,
  onOpenKit,
  onNotify,
}: Props) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyValue = async (key: string, text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      onNotify(`Copied ${label}: ${text}`);
      setTimeout(() => setCopiedKey(null), 1500);
    } catch {
      onNotify("Clipboard unavailable.");
    }
  };

  const exportCssVars = () => {
    const lines = [
      "/* Club Africain 2026/27 Kelme — Official Calibrated Color Tokens (D65) */",
      ":root {",
      "  /* Core Club Identity */",
      ...CORE_CLUB_SWATCHES.map((s) => `  --${s.id}: ${s.hex}; /* ${s.pantone} */`),
      "",
      ...KITS_2627.flatMap((k) => [
        `  /* ${k.officialName} */`,
        ...Object.entries(colorsByKit[k.id]).map(
          ([key, val]) => `  --ca-2627-${k.id}-${key.replace(/[A-Z]/g, (m) => "-" + m.toLowerCase())}: ${val};`
        ),
        "",
      ]),
      "  /* Official Sponsor Inks */",
      ...SPONSOR_INK_SWATCHES.map((s) => `  --${s.id}: ${s.hex}; /* ${s.pantone} */`),
      "}",
    ];
    downloadTextFile(lines.join("\n"), "club-africain-26-27-palette.css", "text/css");
    onNotify("Downloaded CSS design tokens (.css)");
  };

  const exportJsonTokens = () => {
    const out = {
      club: "Club Africain (1920)",
      season: "2026/27",
      supplier: "Kelme",
      calibration: "Neutral D65 daylight textile dye equivalents (compensated for red studio backdrop)",
      core: CORE_CLUB_SWATCHES.map((s) => ({ ...s, metrics: analyzeHex(s.hex) })),
      kits: Object.fromEntries(
        KITS_2627.map((k) => [
          k.id,
          {
            officialName: k.officialName,
            shopUrl: k.shopUrl,
            activeColors: colorsByKit[k.id],
            swatches: k.swatches.map((s) => {
              const live = s.editableKey ? colorsByKit[k.id][s.editableKey] : s.hex;
              return { ...s, hex: live, metrics: analyzeHex(live) };
            }),
          },
        ])
      ),
      sponsors: SPONSOR_INK_SWATCHES.map((s) => ({ ...s, metrics: analyzeHex(s.hex) })),
    };
    downloadTextFile(JSON.stringify(out, null, 2), "club-africain-26-27-tokens.json", "application/json");
    onNotify("Downloaded full PBR + print color tokens (.json)");
  };

  const hasCustom = KITS_2627.some(
    (k) => JSON.stringify(colorsByKit[k.id]) !== JSON.stringify(k.defaultColors)
  );

  return (
    <div className="space-y-7">
      {/* Header row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#C81018] uppercase">
            Phase 01 · D65 Calibrated Textile & Ink Tokens
          </div>
          <h1 className="mt-1 font-display font-black text-3xl sm:text-4xl tracking-tight">
            True 2026/27 Color Palette
          </h1>
          <p className="mt-1 text-sm text-[#5D5F66] max-w-2xl">
            Every swatch carries HEX, RGB, HSL, CMYK, Pantone match, and{" "}
            <span className="font-mono text-xs text-[#111214]">linear sRGB</span> values ready for
            future 3D PBR shading. Click any editable kit swatch to experiment live across the 2D flat-lays.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {hasCustom && (
            <button
              onClick={() => {
                onResetAllColors();
                onNotify("All kit palettes reset to official 26/27 values");
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#C81018]/35 bg-[#C81018]/8 px-3 py-2 text-xs font-bold text-[#A30B12] hover:bg-[#C81018] hover:text-white transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset All
            </button>
          )}
          <button
            onClick={exportCssVars}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8D6CF] bg-white px-3.5 py-2 text-xs font-bold hover:border-[#111214] transition cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> Export .CSS
          </button>
          <button
            onClick={exportJsonTokens}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#111214] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#C81018] transition cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> Export .JSON (w/ Linear PBR)
          </button>
        </div>
      </div>

      {/* Live miniature triptych proof strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white rounded-2xl border border-[#E2E0DA] p-4">
        {KITS_2627.map((k) => {
          const c = colorsByKit[k.id];
          return (
            <button
              key={k.id}
              onClick={() => onOpenKit(k.id)}
              className="flex items-center gap-4 p-2.5 rounded-xl bg-[#F4F3EF] hover:bg-[#EAE8E2] border border-transparent hover:border-[#111214]/20 transition text-left cursor-pointer"
            >
              <div className="w-24 h-24 shrink-0 flex items-center justify-center">
                <JerseyFlatLay
                  kit={k}
                  side="front"
                  colors={c}
                  params={params}
                  showShadow={false}
                  className="w-full h-full"
                />
              </div>
              <div className="min-w-0 flex-1 space-y-2">
                <div>
                  <div className="font-mono text-[9.5px] uppercase tracking-wider text-[#C81018] font-bold">
                    {k.id} · {k.priceTnd} DT
                  </div>
                  <div className="font-display font-black text-sm truncate">{k.officialName}</div>
                </div>
                <div className="flex h-3 rounded-full overflow-hidden border border-black/15">
                  {k.swatches.map((s) => (
                    <span
                      key={s.id}
                      style={{
                        width: `${s.ratio ?? 16}%`,
                        backgroundColor: s.editableKey ? c[s.editableKey] : s.hex,
                      }}
                    />
                  ))}
                </div>
                <div className="font-mono text-[10px] text-[#5D5F66]">
                  {c.primary} / {c.secondary}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* D65 Lighting Calibration Transparency Card */}
      <div className="rounded-2xl border border-amber-300/70 bg-amber-50/70 p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-4 items-center">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-amber-900">
            <SunMedium className="w-4 h-4" /> Studio Lighting Calibration Note
          </div>
          <p className="text-xs sm:text-[13px] text-amber-950/90 leading-relaxed max-w-3xl">
            Official product shoots on <span className="font-mono">clubafricain.com/shop</span> are
            lit inside a deep crimson cyclorama (<span className="font-mono">#8D0812</span>), which
            casts strong warm red bounce onto the white Home hoops and cool silver-grey Away hoops
            (raw pixel sample on the Away yoke reads pinkish <span className="font-mono">#BAABA8</span>{" "}
            in studio). All swatches below are white-balanced to neutral{" "}
            <span className="font-bold">D65 daylight</span> using the outdoor launch photos so the
            true dyed fabrics stay accurate under neutral light.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <div className="text-center">
            <img
              src={KITS_2627[0].refs.front}
              alt="Red studio shot"
              className="w-16 h-16 rounded-lg object-cover border border-amber-900/20"
            />
            <span className="block font-mono text-[9px] text-amber-900 mt-1">Red Studio</span>
          </div>
          <span className="font-mono text-xs text-amber-800">→</span>
          <div className="text-center">
            <img
              src={OFFICIAL_ASSETS.homeDaylightRef}
              alt="Outdoor daylight shot"
              className="w-16 h-16 rounded-lg object-cover border border-amber-900/20"
            />
            <span className="block font-mono text-[9px] text-amber-900 mt-1">Daylight</span>
          </div>
        </div>
      </div>

      {/* Core Club Identity Swatches */}
      <SwatchSection
        code="00"
        title="Core Club Identity & Crest Inks"
        subtitle="Comparing the official flat vector standard (#E40615), dyed match polyester (#C81018), raw site PNG (#FF2E17), optical white, and the silver championship star."
        swatches={CORE_CLUB_SWATCHES}
        copiedKey={copiedKey}
        onCopy={copyValue}
      />

      {/* Per-Kit Calibrated Swatches (with live color pickers!) */}
      {KITS_2627.map((k, idx) => (
        <div key={k.id} className="space-y-3">
          {/* Proportional visual ratio bar */}
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <div className="font-mono text-[10.5px] font-bold text-[#C81018] uppercase tracking-wider">
                0{idx + 1} · {k.subtitle}
              </div>
              <h2 className="font-display font-black text-2xl">{k.officialName}</h2>
            </div>
            <span className="font-mono text-[11px] text-[#5D5F66]">
              Proportional surface coverage · Click swatch pill to live-edit
            </span>
          </div>

          <div className="flex h-6 w-full rounded-xl overflow-hidden border border-[#DCDAD3] shadow-2xs">
            {k.swatches.map((s) => {
              const liveHex = s.editableKey ? colorsByKit[k.id][s.editableKey] : s.hex;
              const { isLight } = analyzeHex(liveHex);
              return (
                <div
                  key={s.id}
                  style={{ width: `${s.ratio ?? 16}%`, backgroundColor: liveHex }}
                  className="flex items-center justify-center overflow-hidden px-1"
                  title={`${s.name}: ${liveHex} (${s.ratio}%)`}
                >
                  {(s.ratio ?? 0) >= 8 && (
                    <span
                      className={`font-mono text-[9.5px] font-bold truncate ${
                        isLight ? "text-black/70" : "text-white/90"
                      }`}
                    >
                      {s.ratio}%
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {k.swatches.map((sw) => {
              const liveHex = sw.editableKey ? colorsByKit[k.id][sw.editableKey] : sw.hex;
              return (
                <SwatchCard
                  key={sw.id}
                  swatch={sw}
                  liveHex={liveHex}
                  copiedKey={copiedKey}
                  onCopy={copyValue}
                  onEdit={
                    sw.editableKey
                      ? (hex) => onColorChange(k.id, sw.editableKey!, hex)
                      : undefined
                  }
                />
              );
            })}
          </div>
        </div>
      ))}

      {/* Official Partner & Sponsor Inks */}
      <SwatchSection
        code="04"
        title="Official 26/27 Partner & Sponsor Inks"
        subtitle="Note: Boga, Natilait, and Wifak Bank flip to pure monochrome white (#F8F8F7) on the Third Noir jersey."
        swatches={SPONSOR_INK_SWATCHES}
        copiedKey={copiedKey}
        onCopy={copyValue}
      />
    </div>
  );
}

function SwatchSection({
  code,
  title,
  subtitle,
  swatches,
  copiedKey,
  onCopy,
}: {
  code: string;
  title: string;
  subtitle: string;
  swatches: SwatchDef[];
  copiedKey: string | null;
  onCopy: (key: string, text: string, label: string) => void;
}) {
  return (
    <section className="space-y-3">
      <div>
        <div className="font-mono text-[10.5px] font-bold text-[#C81018] uppercase tracking-wider">
          {code} · Reference Standards
        </div>
        <h2 className="font-display font-black text-2xl">{title}</h2>
        <p className="text-xs sm:text-sm text-[#5D5F66] mt-0.5">{subtitle}</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {swatches.map((sw) => (
          <SwatchCard key={sw.id} swatch={sw} liveHex={sw.hex} copiedKey={copiedKey} onCopy={onCopy} />
        ))}
      </div>
    </section>
  );
}

function SwatchCard({
  swatch,
  liveHex,
  copiedKey,
  onCopy,
  onEdit,
}: {
  swatch: SwatchDef;
  liveHex: string;
  copiedKey: string | null;
  onCopy: (key: string, text: string, label: string) => void;
  onEdit?: (hex: string) => void;
}) {
  const m = analyzeHex(liveHex);
  const modified = liveHex.toUpperCase() !== swatch.hex.toUpperCase();
  const formaSnippet = formaMatSnippet(swatch.name, liveHex, swatch.roughness);

  return (
    <div className="bg-white rounded-2xl border border-[#E2E0DA] overflow-hidden flex flex-col shadow-2xs">
      {/* Large honest color chip */}
      <div
        className="h-24 p-3.5 flex flex-col justify-between relative border-b border-black/8"
        style={{ backgroundColor: liveHex }}
      >
        <div className="flex items-start justify-between gap-2">
          <span
            className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded-full ${
              m.isLight ? "bg-black/10 text-black/80" : "bg-white/15 text-white"
            }`}
          >
            {swatch.pantone}
          </span>
          {onEdit && (
            <label
              className={`relative font-mono text-[9.5px] font-bold px-2 py-0.5 rounded-full cursor-pointer transition ${
                m.isLight
                  ? "bg-white/80 text-black hover:bg-white"
                  : "bg-black/45 text-white hover:bg-black/75"
              }`}
              title="Click to customize live on flat-lay"
            >
              {modified ? "Edited ✎" : "Edit ✎"}
              <input
                type="color"
                value={liveHex}
                onChange={(e) => onEdit(e.target.value.toUpperCase())}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
            </label>
          )}
        </div>
        <div className="flex items-end justify-between">
          <button
            onClick={() => onCopy(`${swatch.id}-hex`, m.hex, swatch.name)}
            className={`inline-flex items-center gap-1.5 font-mono text-base font-bold tracking-tight cursor-pointer ${
              m.isLight ? "text-[#111214]" : "text-white"
            }`}
          >
            {m.hex}
            {copiedKey === `${swatch.id}-hex` ? (
              <Check className="w-3.5 h-3.5" />
            ) : (
              <Copy className="w-3 h-3 opacity-65" />
            )}
          </button>
          {swatch.ratio !== undefined && (
            <span
              className={`font-mono text-[10px] font-semibold ${
                m.isLight ? "text-black/60" : "text-white/75"
              }`}
            >
              {swatch.ratio}% area
            </span>
          )}
        </div>
      </div>

      {/* Technical breakdowns */}
      <div className="p-3.5 space-y-2.5 flex-1 flex flex-col justify-between">
        <div>
          <div className="font-display font-bold text-sm text-[#111214]">{swatch.name}</div>
          <div className="text-[11.5px] text-[#5D5F66]">{swatch.role}</div>
          <div className="text-[10.5px] text-[#7D7F87] mt-0.5">Finish: {swatch.finish}</div>
          {swatch.note && (
            <div className="text-[10.5px] text-[#665028] bg-amber-50 border border-amber-200/70 rounded-md px-2 py-1 mt-2">
              {swatch.note}
            </div>
          )}
        </div>

        <div className="space-y-1 pt-2 border-t border-[#F0EFEA] font-mono text-[10px] text-[#4A4C54]">
          <div className="flex justify-between">
            <span className="text-[#85878F]">RGB</span>
            <span>{m.rgb.join(", ")}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#85878F]">HSL</span>
            <span>
              {m.hsl[0]}°, {m.hsl[1]}%, {m.hsl[2]}%
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#85878F]">CMYK</span>
            <span>{m.cmyk.map((v) => `${v}%`).join(" ")}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#85878F]">Linear PBR</span>
            <span>
              ({m.linear[0]}, {m.linear[1]}, {m.linear[2]})
            </span>
          </div>
        </div>

        <button
          onClick={() => onCopy(`${swatch.id}-mat`, formaSnippet, "forma-3d mat()")}
          className="w-full flex items-center justify-between gap-2 rounded-lg bg-[#F5F4F0] hover:bg-[#EAE8E1] px-2.5 py-1.5 font-mono text-[9.5px] text-[#33363C] transition cursor-pointer"
          title="Copy ready-to-use Forma-Pipe mat() call for Phase 3 3D reconstruction"
        >
          <span className="truncate">{formaSnippet}</span>
          {copiedKey === `${swatch.id}-mat` ? (
            <Check className="w-3 h-3 text-emerald-700 shrink-0" />
          ) : (
            <Copy className="w-3 h-3 opacity-60 shrink-0" />
          )}
        </button>
      </div>
    </div>
  );
}
