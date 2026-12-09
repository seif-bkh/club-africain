/* --------------------------------------------------------------------------
 * Phase 02 — UV Texture Atlas layout & baking engine.
 *
 * Bakes pattern-piece UV atlases directly from the approved 2D SVG layers
 * (JerseyFlatLay viewBox crops). Layout math:
 *   canvas square S×S (1024 / 2048 / 4096), pieces listed as normalized rects.
 *   Each piece is fitted with an aspect-preserving transform:
 *     scale = min(cellW / srcW, cellH / srcH)
 *     px(mm) conversion: source garment is 640 units tall = 730 mm,
 *     so mmPerPx = (730 / 640) / scale.
 *   Normal map from color luminance via Sobel gradient:
 *     N = normalize( (h(x-1)-h(x+1)) * s, (h(y+1)-h(y-1)) * s, 1 ).
 *
 * IMPORTANT (production hygiene):
 *   - The COLOR atlas contains ONLY garment artwork (transparent elsewhere).
 *     No labels, no rulers, no guides — labels/rulers belong on the GUIDE map.
 *   - The GUIDE canvas mirrors every piece placement plus a silhouette ghost,
 *     UV cage, u/v ranges, mirror flags and mm dimensions.
 * -------------------------------------------------------------------------- */

export type AtlasKind = "six" | "pieces";

export interface AtlasPieceDef {
  /** key used to locate the mounted source SVG in the hidden pool */
  key: string;
  label: string;
  kindLabel: string;
  kitId: "home" | "away" | "third";
  /** source SVG viewBox string (w,h drive aspect fit) */
  viewBox: string;
  viewBoxWH: [number, number];
  /** normalized canvas rect */
  rect: { x: number; y: number; w: number; h: number };
  flipped: boolean;
  note: string;
}

const FULL = "0 0 600 640";
const TORSO = "130 60 340 580";
const SLEEVE_L_VB = "22 98 178 190";
const SLEEVE_R_VB = "400 98 178 190";
const COLLAR_VB = "150 40 300 110";
const CREST_VB = "312 100 126 172";
const FABRIC_VB = "130 270 340 250";
const JACQ_VB = "300 400 120 120";

const pad = (p: Record<string, AtlasPieceDef>) => Object.values(p);

const base = (opts: Partial<AtlasPieceDef> & { key: string; label: string; kitId: AtlasPieceDef["kitId"] }): AtlasPieceDef => ({
  kindLabel: "",
  viewBox: FULL,
  viewBoxWH: [600, 640],
  rect: { x: 0, y: 0, w: 0.5, h: 1 / 3 },
  flipped: false,
  note: "",
  ...opts,
});

/** All three kits, front + back panels, 2 columns × 3 rows. */
export const SIX_PANEL_LAYOUT: readonly AtlasPieceDef[] = (() => {
  const out: AtlasPieceDef[] = [];
  const rows: AtlasPieceDef["kitId"][] = ["home", "away", "third"];
  const names: Record<string, string> = { home: "Home Officiel", away: "Away Extérieur Gris", third: "Third Noir" };
  rows.forEach((kitId, r) => {
    (["front", "back"] as const).forEach((side, c) => {
      out.push(
        base({
          key: `panel-${kitId}-${side}`,
          label: `${names[kitId]} — ${side === "front" ? "Front" : "Back"}`,
          kindLabel: side === "front" ? "Front panel" : "Back panel",
          kitId,
          flipped: false,
          rect: { x: c * 0.5, y: r / 3, w: 0.5, h: 1 / 3 },
          note: side,
        })
      );
    });
  });
  return out;
})();

/** Pattern-piece breakdown for one kit: torso panels, sleeves, collar, crest, fabric tiles. */
export function piecesLayoutFor(kitId: AtlasPieceDef["kitId"]): readonly AtlasPieceDef[] {
  const n: Record<string, string> = { home: "Home", away: "Away", third: "Third" };
  return pad({
    front: base({
      key: `piece-${kitId}-front`,
      label: `${n[kitId]} torso — front`,
      kindLabel: "Torso pattern piece",
      kitId,
      viewBox: TORSO,
      viewBoxWH: [340, 580],
      rect: { x: 0.015, y: 0.015, w: 0.47, h: 0.485 },
      note: "torso only, sleeves split off",
    }),
    back: base({
      key: `piece-${kitId}-back`,
      label: `${n[kitId]} torso — back`,
      kindLabel: "Torso pattern piece",
      kitId,
      viewBox: TORSO,
      viewBoxWH: [340, 580],
      rect: { x: 0.515, y: 0.015, w: 0.47, h: 0.485 },
      note: "torso only, sleeves split off",
    }),
    sleeveL: base({
      key: `piece-${kitId}-sleeveL`,
      label: `${n[kitId]} sleeve L`,
      kindLabel: "Sleeve piece",
      kitId,
      viewBox: SLEEVE_L_VB,
      viewBoxWH: [178, 190],
      rect: { x: 0.015, y: 0.515, w: 0.235, h: 0.225 },
      note: "mirror of R across x=300",
    }),
    sleeveR: base({
      key: `piece-${kitId}-sleeveR`,
      label: `${n[kitId]} sleeve R`,
      kindLabel: "Sleeve piece",
      kitId,
      viewBox: SLEEVE_R_VB,
      viewBoxWH: [178, 190],
      rect: { x: 0.262, y: 0.515, w: 0.235, h: 0.225 },
      flipped: true,
      note: "mirror of L across x=300",
    }),
    collar: base({
      key: `piece-${kitId}-collar`,
      label: `${n[kitId]} collar`,
      kindLabel: "Collar detail",
      kitId,
      viewBox: COLLAR_VB,
      viewBoxWH: [300, 110],
      rect: { x: 0.515, y: 0.515, w: 0.47, h: 0.225 },
      note: "front collar & neckband",
    }),
    crest: base({
      key: `piece-${kitId}-crest`,
      label: `${n[kitId]} crest zone`,
      kindLabel: "Chest detail",
      kitId,
      viewBox: CREST_VB,
      viewBoxWH: [126, 172],
      rect: { x: 0.015, y: 0.755, w: 0.235, h: 0.23 },
      note: "silver-star crest area",
    }),
    fabric: base({
      key: `piece-${kitId}-fabric`,
      label: `${n[kitId]} hoop fabric`,
      kindLabel: "Fabric tile",
      kitId,
      viewBox: FABRIC_VB,
      viewBoxWH: [340, 250],
      rect: { x: 0.262, y: 0.755, w: 0.235, h: 0.23 },
      note: "distressed brush-stroke field",
    }),
    jacq: base({
      key: `piece-${kitId}-jacq`,
      label: `${n[kitId]} jacquard tile`,
      kindLabel: "Knit tile",
      kitId,
      viewBox: JACQ_VB,
      viewBoxWH: [120, 120],
      rect: { x: 0.515, y: 0.755, w: 0.235, h: 0.23 },
      note: "vertical-bar engineered knit",
    }),
    star: base({
      key: `piece-${kitId}-crest2`,
      label: `${n[kitId]} crest 2×`,
      kindLabel: "Detail scale",
      kitId,
      viewBox: CREST_VB,
      viewBoxWH: [126, 172],
      rect: { x: 0.765, y: 0.755, w: 0.22, h: 0.23 },
      note: "duplicate at inspection scale",
    }),
  });
}

export interface PiecePlacement {
  def: AtlasPieceDef;
  x: number;
  y: number;
  w: number;
  h: number;
  scale: number;
  mmPerPx: number;
  /** normalized UV rect */
  uv: { u0: number; v0: number; u1: number; v1: number };
  /** real garment mm dimensions implied by this bake */
  mm: { w: number; h: number };
  mirrored: boolean;
}

/** Aspect-preserving fit of a source viewBox into a normalized cell. */
export function fitPiece(
  def: AtlasPieceDef,
  size: number
): { x: number; y: number; w: number; h: number; scale: number; mmPerPx: number } {
  const cellW = def.rect.w * size;
  const cellH = def.rect.h * size;
  const [sw, sh] = def.viewBoxWH;
  const scale = Math.min(cellW / sw, cellH / sh);
  const w = sw * scale;
  const h = sh * scale;
  const x = def.rect.x * size + (cellW - w) / 2;
  const y = def.rect.y * size + (cellH - h) / 2;
  // Garment source: 640 units tall = 730 mm
  const mmPerPx = (730 / 640) / scale;
  return { x, y, w, h, scale, mmPerPx };
}

function placementOf(def: AtlasPieceDef, fit: ReturnType<typeof fitPiece>): PiecePlacement {
  return {
    def,
    x: fit.x,
    y: fit.y,
    w: fit.w,
    h: fit.h,
    scale: fit.scale,
    mmPerPx: fit.mmPerPx,
    uv: {
      u0: Number((def.rect.x).toFixed(5)),
      v0: Number((def.rect.y).toFixed(5)),
      u1: Number((def.rect.x + def.rect.w).toFixed(5)),
      v1: Number((def.rect.y + def.rect.h).toFixed(5)),
    },
    mm: { w: fit.w * fit.mmPerPx, h: fit.h * fit.mmPerPx },
    mirrored: def.flipped,
  };
}

/** Serialize a mounted SVG element into a drawable <img> at target size. */
export function svgElementToImage(svg: SVGSVGElement, w: number, h: number): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const clone = svg.cloneNode(true) as SVGSVGElement;
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    clone.setAttribute("width", String(Math.max(1, Math.round(w))));
    clone.setAttribute("height", String(Math.max(1, Math.round(h))));
    clone.removeAttribute("class");
    const data = new XMLSerializer().serializeToString(clone);
    const url = URL.createObjectURL(new Blob([data], { type: "image/svg+xml;charset=utf-8" }));
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = (e) => {
      URL.revokeObjectURL(url);
      reject(e);
    };
    img.src = url;
  });
}

export interface BakeResult {
  /** Production albedo: garment artwork only, transparent elsewhere. */
  color: HTMLCanvasElement;
  /** UV guide: silhouette ghost + UV cage + labels + mirror flags. */
  guide: HTMLCanvasElement;
  placements: PiecePlacement[];
}

/** Compose the atlas onto square canvases (production color + UV guide). */
export async function bakeAtlas(
  pieces: readonly AtlasPieceDef[],
  resolveSvg: (key: string) => SVGSVGElement | null,
  size: number
): Promise<BakeResult> {
  const color = document.createElement("canvas");
  const guide = document.createElement("canvas");
  color.width = color.height = guide.width = guide.height = size;
  const ctx = color.getContext("2d")!;
  const gtx = guide.getContext("2d")!;
  gtx.clearRect(0, 0, size, size);

  const placements: PiecePlacement[] = [];
  const fontPx = Math.max(13, Math.round(size * 0.0095));

  for (const def of pieces) {
    const svg = resolveSvg(def.key);
    if (!svg) continue;
    const fit = fitPiece(def, size);
    const placement = placementOf(def, fit);
    placements.push(placement);

    const img = await svgElementToImage(svg, fit.w, fit.h);
    ctx.save();
    if (def.flipped) {
      ctx.translate(fit.x + fit.w, fit.y);
      ctx.scale(-1, 1);
      ctx.drawImage(img, 0, 0, fit.w, fit.h);
    } else {
      ctx.drawImage(img, fit.x, fit.y, fit.w, fit.h);
    }
    ctx.restore();

    // UV guide only: garment ghost + UV cage + metadata (never in the color atlas)
    gtx.save();
    if (def.flipped) {
      gtx.translate(fit.x + fit.w, fit.y);
      gtx.scale(-1, 1);
      gtx.drawImage(img, 0, 0, fit.w, fit.h);
    } else {
      gtx.drawImage(img, fit.x, fit.y, fit.w, fit.h);
    }
    gtx.restore();

    // UV cage overlay
    gtx.strokeStyle = "#0284C7";
    gtx.lineWidth = Math.max(2, size * 0.0016);
    gtx.strokeRect(fit.x, fit.y, fit.w, fit.h);
    gtx.fillStyle = "rgba(2,132,199,0.10)";
    gtx.fillRect(fit.x, fit.y, fit.w, fit.h);

    gtx.fillStyle = "#0369A1";
    gtx.font = `700 ${fontPx + 2}px "JetBrains Mono", monospace`;
    gtx.fillText(def.label, fit.x + 8, fit.y + fontPx + 8);
    gtx.font = `500 ${fontPx - 2}px "JetBrains Mono", monospace`;
    gtx.fillText(
      `u ${placement.uv.u0.toFixed(3)}–${placement.uv.u1.toFixed(3)}  v ${placement.uv.v0.toFixed(3)}–${placement.uv.v1.toFixed(3)}`,
      fit.x + 8,
      fit.y + (fontPx + 2) * 2 + 8
    );
    gtx.fillText(
      `${placement.mm.w.toFixed(0)} × ${placement.mm.h.toFixed(0)} mm`,
      fit.x + 8,
      fit.y + (fontPx + 2) * 3 + 8
    );
    if (def.flipped) {
      gtx.font = `700 ${fontPx}px "JetBrains Mono", monospace`;
      gtx.fillStyle = "#B45309";
      gtx.fillText("⇋ MIRRORED", fit.x + 8, fit.y + (fontPx + 2) * 4 + 8);
    }
  }

  return { color, guide, placements };
}

/** Sobel-derived tangent-space normal map from a color canvas. */
export function deriveNormalMap(src: HTMLCanvasElement, strength = 1.6): HTMLCanvasElement {
  const w = src.width;
  const h = src.height;
  const input = src.getContext("2d")!.getImageData(0, 0, w, h);
  const out = document.createElement("canvas");
  out.width = w;
  out.height = h;
  const octx = out.getContext("2d")!;
  const output = octx.createImageData(w, h);

  const heightAt = (x: number, y: number): number => {
    const cx = Math.max(0, Math.min(w - 1, x));
    const cy = Math.max(0, Math.min(h - 1, y));
    const i = (cy * w + cx) * 4;
    return (0.299 * input.data[i] + 0.587 * input.data[i + 1] + 0.114 * input.data[i + 2]) / 255;
  };

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = (heightAt(x - 1, y) - heightAt(x + 1, y)) * strength;
      const dy = (heightAt(x, y + 1) - heightAt(x, y - 1)) * strength;
      const len = Math.hypot(dx, dy, 1);
      const o = (y * w + x) * 4;
      output.data[o] = ((dx / len) * 0.5 + 0.5) * 255;
      output.data[o + 1] = ((dy / len) * 0.5 + 0.5) * 255;
      output.data[o + 2] = ((1 / len) * 0.5 + 0.5) * 255;
      output.data[o + 3] = 255;
    }
  }
  octx.putImageData(output, 0, 0);
  return out;
}

/** Roughness map: transparent (non-garment) cells stay at 0.82 matte cloth baseline. */
export function deriveRoughnessMap(src: HTMLCanvasElement): HTMLCanvasElement {
  const w = src.width;
  const h = src.height;
  const input = src.getContext("2d")!.getImageData(0, 0, w, h);
  const out = document.createElement("canvas");
  out.width = w;
  out.height = h;
  const octx = out.getContext("2d")!;
  const output = octx.createImageData(w, h);
  for (let i = 0; i < input.data.length; i += 4) {
    const lum = (0.299 * input.data[i] + 0.587 * input.data[i + 1] + 0.114 * input.data[i + 2]) / 255;
    const a = input.data[i + 3];
    const r = a < 10 ? 200 : Math.round(232 - 60 * lum);
    output.data[i] = output.data[i + 1] = output.data[i + 2] = r;
    output.data[i + 3] = 255;
  }
  octx.putImageData(output, 0, 0);
  return out;
}

/** Checkerboard UV-validation map (16×16 tiles). */
export function checkerboardCanvas(w: number, h: number, tiles = 16): HTMLCanvasElement {
  const out = document.createElement("canvas");
  out.width = w;
  out.height = h;
  const ctx = out.getContext("2d")!;
  const t = w / tiles;
  for (let y = 0; y < tiles; y++) {
    for (let x = 0; x < tiles; x++) {
      ctx.fillStyle = (x + y) % 2 === 0 ? "#E40615" : "#F5F4F0";
      ctx.fillRect(x * t, y * t, t, t);
    }
  }
  return out;
}
