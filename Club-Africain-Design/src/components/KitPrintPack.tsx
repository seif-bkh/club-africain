import { useRef, useState } from "react";
import { Check, Download, Image as ImageIcon, Package, Shirt } from "lucide-react";
import { KITS_2627, type KitColorOverrides, type KitId } from "../lib/kits";
import type { BackNameset, RearEdition } from "../lib/matchBackMath";
import {
  exportSvgElementAsPng,
  exportSvgElementAsSvg,
} from "../lib/colorMath";
import {
  JerseyFlatLay,
  type JerseyLayerFlags,
  type JerseyPatternParams,
} from "./JerseyFlatLay";
import { RearEditionSelect } from "./RearEditionSelect";

interface Props {
  colorsByKit: Record<KitId, KitColorOverrides>;
  layers: JerseyLayerFlags;
  params: JerseyPatternParams;
  matId: "d65" | "paper" | "slate" | "obsidian" | "crimson";
  onNotify: (msg: string) => void;
  rearEdition: RearEdition;
  onRearEditionChange: (edition: RearEdition) => void;
  matchNameset: BackNameset;
  onToggleMatchNameset: () => void;
}

const BACKDROPS: Record<Props["matId"], { bg: string; dark: boolean }> = {
  d65: { bg: "#E5E5E0", dark: false },
  paper: { bg: "#F7F6F2", dark: false },
  slate: { bg: "#32353B", dark: true },
  obsidian: { bg: "#101114", dark: true },
  crimson: { bg: "#6F0810", dark: true },
};

export function KitPrintPack({
  colorsByKit,
  layers,
  params,
  matId,
  onNotify,
  rearEdition,
  onRearEditionChange,
  matchNameset,
  onToggleMatchNameset,
}: Props) {
  const [exporting, setExporting] = useState<string | null>(null);
  const refs = useRef<Record<string, SVGSVGElement | null>>({});
  const backdrop = BACKDROPS[matId];

  const key = (kitId: KitId, side: "front" | "back") => `${kitId}-${side}`;

  const exportOne = (kitId: KitId, side: "front" | "back", format: "svg" | "png") => {
    const svg = refs.current[key(kitId, side)];
    if (!svg) return;
    const kit = KITS_2627.find((k) => k.id === kitId)!;
    const name = `club-africain-26-27-${kitId}-${side}`;
    if (format === "svg") {
      exportSvgElementAsSvg(svg, `${name}.svg`);
      onNotify(`Exported ${kit.shortLabel} ${side} — SVG`);
    } else {
      exportSvgElementAsPng(svg, `${name}-2400px.png`, 2400)
        .then(() => onNotify(`Exported ${kit.shortLabel} ${side} — 2400px PNG`))
        .catch(() => onNotify("PNG export failed."));
    }
  };

  const exportAll = async (format: "svg" | "png") => {
    setExporting(format);
    try {
      for (const kit of KITS_2627) {
        for (const side of ["front", "back"] as const) {
          const svg = refs.current[key(kit.id, side)];
          if (!svg) continue;
          const name = `club-africain-26-27-${kit.id}-${side}`;
          if (format === "svg") {
            exportSvgElementAsSvg(svg, `${name}.svg`);
          } else {
            await exportSvgElementAsPng(svg, `${name}-2400px.png`, 2400);
          }
          // let the browser flush each download
          await new Promise((r) => setTimeout(r, 260));
        }
      }
      onNotify(
        format === "svg"
          ? "Exported all 6 flat-lays as SVG (3 fronts + 3 backs)"
          : "Exported all 6 flat-lays as 2400px PNGs (3 fronts + 3 backs)"
      );
    } finally {
      setExporting(null);
    }
  };

  const hasAny = KITS_2627.length > 0;

  return (
    <section className="rounded-2xl border border-[#E2E0DA] bg-white overflow-hidden" aria-labelledby="kit-print-title">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-[#ECEAE4]">
        <div>
          <div className="font-mono text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#C81018]">
            Front &amp; Back Print Pack
          </div>
          <h2 id="kit-print-title" className="font-display font-black text-xl mt-0.5">
            All three kits, front and back
          </h2>
          <p className="text-[12px] text-[#5D5F66] mt-0.5">
            Export all six views. All three kits share the photo-based match layout (with white name &amp; numbers on the Third kit); the shop edition shows the retail sponsors instead.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <RearEditionSelect edition={rearEdition} onChange={onRearEditionChange} />
          {rearEdition === "match" && (
            <button
              onClick={onToggleMatchNameset}
              aria-pressed={matchNameset.enabled}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[11.5px] font-bold transition cursor-pointer ${
                matchNameset.enabled
                  ? "border-[#111214] bg-[#111214] text-white"
                  : "border-[#D8D6CF] bg-white text-[#5D5F66] hover:text-[#111214]"
              }`}
            >
              <Shirt className="w-3.5 h-3.5" />
              Match nameset {matchNameset.enabled ? "on" : "off"}
            </button>
          )}
          <button
            onClick={() => exportAll("svg")}
            disabled={!hasAny || exporting !== null}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#E40615] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#ff1b2a] disabled:opacity-50 transition cursor-pointer"
          >
            {exporting === "svg" ? (
              <span className="w-3.5 h-3.5 rounded-full border-2 border-white/40 border-t-white animate-spin" />
            ) : (
              <Package className="w-3.5 h-3.5" />
            )}
            Export all 6 SVG
          </button>
          <button
            onClick={() => exportAll("png")}
            disabled={!hasAny || exporting !== null}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8D6CF] bg-white px-3.5 py-2 text-xs font-bold text-[#111214] hover:border-[#111214] disabled:opacity-50 transition cursor-pointer"
          >
            {exporting === "png" ? (
              <span className="w-3.5 h-3.5 rounded-full border-2 border-black/20 border-t-black animate-spin" />
            ) : (
              <ImageIcon className="w-3.5 h-3.5" />
            )}
            PNG ×6
          </button>
        </div>
      </div>

      {/* 3 kits × 2 sides */}
      <div className="divide-y divide-[#ECEAE4]">
        {KITS_2627.map((kit, idx) => (
          <div key={kit.id} className="p-4 sm:p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-[11px] font-bold text-[#C81018]">0{idx + 1}</span>
                <h3 className="font-display font-black text-base">{kit.officialName}</h3>
                <span className="font-mono text-[10.5px] text-[#787A82] uppercase tracking-wider">
                  {kit.supplier} · {kit.season} · {kit.priceTnd} DT
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                {(["front", "back"] as const).map((side) => (
                  <div key={side} className="flex items-center gap-1">
                    <button
                      onClick={() => exportOne(kit.id, side, "svg")}
                      className="inline-flex items-center gap-1 rounded-md border border-[#DCDAD3] bg-white px-2 py-1 font-mono text-[10px] font-bold text-[#33363C] hover:border-[#111214] transition cursor-pointer"
                      title={`Export ${kit.shortLabel} ${side} as SVG`}
                    >
                      <Download className="w-2.5 h-2.5" />
                      {side.toUpperCase()} SVG
                    </button>
                    <button
                      onClick={() => exportOne(kit.id, side, "png")}
                      className="inline-flex items-center gap-1 rounded-md border border-[#DCDAD3] bg-[#F6F5F1] px-2 py-1 font-mono text-[10px] font-bold text-[#33363C] hover:border-[#111214] transition cursor-pointer"
                      title={`Export ${kit.shortLabel} ${side} as PNG`}
                    >
                      PNG
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {(["front", "back"] as const).map((side) => (
                <figure
                  key={side}
                  className="rounded-xl border border-[#E6E4DD] overflow-hidden"
                  style={{ backgroundColor: backdrop.bg }}
                >
                  <div
                    className={`flex items-center justify-between px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.18em] ${
                      backdrop.dark
                        ? "text-white/70 border-b border-white/10"
                        : "text-[#111214]/65 border-b border-black/10"
                    }`}
                  >
                    <span>{side === "front" ? "01 · Front panel" : "02 · Back panel"}</span>
                    <span>{side === "front" ? "CREST + SPONSORS" : `${rearEdition} edition`}</span>
                  </div>
                  <JerseyFlatLay
                    ref={(el) => {
                      refs.current[key(kit.id, side)] = el;
                    }}
                    kit={kit}
                    side={side}
                    colors={colorsByKit[kit.id]}
                    layers={layers}
                    params={params}
                    rearEdition={rearEdition}
                    showBackNumber={side === "back" && matchNameset.enabled}
                    playerName={matchNameset.name}
                    playerNumber={matchNameset.number}
                    showShadow={false}
                    className="w-full block"
                    viewBoxOverride="0 0 600 640"
                  />
                  <figcaption
                    className={`px-3 py-1.5 font-mono text-[10px] flex items-center gap-1.5 ${
                      backdrop.dark ? "text-white/55" : "text-[#5D5F66]"
                    }`}
                  >
                    <Check className="w-3 h-3 text-emerald-500" />
                    {side === "front"
                      ? "Kelme, silver-star crest, JII, Ooredoo and sleeve badges"
                      : rearEdition === "shop"
                      ? kit.id === "third"
                        ? "Shop edition: red motto & monochrome white Wifak Bank"
                        : "Shop edition with Wifak Bank and Stil"
                      : kit.id === "third"
                      ? "Match edition: red motto, white name & white split-cut numbers"
                      : "Match edition: level motto, light name hoop & split-cut numbers"}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="px-5 py-3 bg-[#F6F5F1] border-t border-[#ECEAE4] font-mono text-[10.5px] text-[#5D5F66] flex flex-wrap items-center gap-x-4 gap-y-1">
        <span>600 x 640 vector artboard</span>
        <span>·</span>
        <span>EXPORT 2400 px</span>
        <span>·</span>
        <span>{rearEdition === "shop" ? "Shop backs" : matchNameset.enabled ? `Match preview: ${matchNameset.name} #${matchNameset.number}` : "Blank match nameset"}</span>
      </div>
    </section>
  );
}
