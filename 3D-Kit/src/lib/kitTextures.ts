/* --------------------------------------------------------------------------
 * Runtime texture bake — 2D flat-lay artwork -> PBR atlas + inline maps.
 *
 * Strategy 15 §2 keeps the approved SVG artwork as the single source of truth:
 * we mount one hidden `JerseyFlatLay` per kit / side / crop, serialise it, and
 * composite the crops into the atlas islands defined by `kitUV.ts`. Nothing is
 * re-drawn, so every hoop, jacquard line and sponsor mark stays pixel-identical
 * to `Club-Africain-Design`.
 *
 * Outputs (all square, sRGB albedo + linear data maps):
 *   albedo    — garment artwork only, transparent gutter elsewhere
 *   normal    — Sobel-derived tangent-space normal from the albedo luminance
 *   roughness — matte polyester baseline, slightly glossier on dark ink
 *   + a `guide` canvas carrying UV cages, labels and mm dimensions for QA
 * -------------------------------------------------------------------------- */

import * as THREE from "three";
import { ISLAND_ORDER, type AtlasCrop, type IslandDef } from "./kitUV";
import { embedFontCss } from "./fontEmbed";
import { deriveNormalMap, deriveRoughnessMap, type AtlasKind } from "../clubafricain/lib/atlasLayout";
import { KITS_2627, type KitId } from "../clubafricain/lib/kits";

export type KitTextureSet = {
  albedo: THREE.Texture;
  normal: THREE.Texture;
  roughness: THREE.Texture;
  guide: HTMLCanvasElement;
  canvases: { albedo: HTMLCanvasElement; normal: HTMLCanvasElement; roughness: HTMLCanvasElement };
  stats: { size: number; ms: number; islands: number };
};

/** Hidden mount point for the off-screen flat-lay pool. */
const POOL_ID = "clubafricain-flatlay-pool";

function poolHost(): HTMLDivElement {
  let host = document.getElementById(POOL_ID) as HTMLDivElement | null;
  if (!host) {
    host = document.createElement("div");
    host.id = POOL_ID;
    host.setAttribute("aria-hidden", "true");
    host.style.cssText =
      "position:absolute;left:-20000px;top:0;width:1200px;overflow:hidden;pointer-events:none;opacity:0;";
    document.body.appendChild(host);
  }
  return host;
}

/** Frames the flat-lay in a 1200 × 1280 box (2× its 600 × 640 viewBox). */
const LAYOUT_BOX = 1280;

/**
 * Flat-lay SVG user units -> sprite pixels. The `<svg>` is rendered at
 * LAYOUT_BOX wide (scale = 2) and has no `<style>` block, so we can drop a
 * `<style>` element carrying the four brand fonts into the clone and the SVG
 * rasteriser resolves `font-family="Archivo"` exactly like the DOM does.
 */
function serializeSvg(
  svg: SVGSVGElement,
  width: number,
  height: number,
  fontCss: string
): string {
  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  clone.setAttribute("xmlns:xlink", "http://www.w3.org/1999/xlink");
  clone.setAttribute("width", String(width));
  clone.setAttribute("height", String(height));
  clone.removeAttribute("class");
  const bg = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  bg.setAttribute("x", "0");
  bg.setAttribute("y", "0");
  bg.setAttribute("width", "600");
  bg.setAttribute("height", "640");
  bg.setAttribute("fill", "none");
  clone.insertBefore(bg, clone.firstChild);
  const style = document.createElementNS("http://www.w3.org/2000/svg", "style");
  style.textContent = fontCss;
  clone.insertBefore(style, clone.firstChild);
  return new XMLSerializer().serializeToString(clone);
}

/**
 * The rasteriser runs the SVG in an isolated image document, so external
 * `@import` / `url()` font references are dropped. `embedFontCss()` inlines the
 * brand faces as data URIs instead; if that fails the bake still completes with
 * system fallbacks rather than throwing.
 */
async function ensureFonts(): Promise<string> {
  try {
    return await embedFontCss();
  } catch (e) {
    console.warn("font embedding failed, falling back to system faces", e);
    return "";
  }
}

function rasterise(svgMarkup: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const blob = new Blob([svgMarkup], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (e) => {
      URL.revokeObjectURL(url);
      reject(new Error(`SVG rasterise failed: ${String(e)}`));
    };
    img.src = url;
  });
}

export interface BakeRequest {
  kitId: KitId;
  size?: number;
  /** Hidden flat-lay elements keyed `${side}` (front / back). */
  sources: { front: SVGSVGElement | null; back: SVGSVGElement | null };
  /** Optional caller-owned canvases to reuse. */
  target?: { albedo: HTMLCanvasElement };
  /** Self-contained `@font-face` block (see `embedFontCss`). */
  fontCss?: string;
}

export interface BakeOutput {
  albedo: HTMLCanvasElement;
  guide: HTMLCanvasElement;
  size: number;
  islands: { key: string; px: { x: number; y: number; w: number; h: number } }[];
}

/** Compose the atlas from a kit's front + back flat-lay elements. */
export async function composeAtlas(req: BakeRequest): Promise<BakeOutput> {
  const size = req.size ?? 2048;
  const albedo = req.target?.albedo ?? document.createElement("canvas");
  albedo.width = albedo.height = size;
  const actx = albedo.getContext("2d")!;
  actx.clearRect(0, 0, size, size);
  const guide = document.createElement("canvas");
  guide.width = guide.height = size;
  const gctx = guide.getContext("2d")!;

  const fontCss = req.fontCss ?? "";
  const cache = new Map<string, HTMLImageElement>();
  for (const side of ["front", "back"] as const) {
    const el = req.sources[side];
    if (!el) continue;
    const markup = serializeSvg(el, LAYOUT_BOX, LAYOUT_BOX, fontCss);
    cache.set(side, await rasterise(markup));
  }

  const fontPx = Math.max(12, Math.round(size * 0.009));
  const islands: BakeOutput["islands"] = [];
  const drawIsland = (island: IslandDef) => {
    const px = {
      x: Math.round(island.rect.x * size),
      y: Math.round(island.rect.y * size),
      w: Math.round(island.rect.w * size),
      h: Math.round(island.rect.h * size),
    };
    islands.push({ key: island.key, px });
    const sprite = cache.get(island.side);
    const crop = island.crop as AtlasCrop;
    if (sprite) {
      // Aspect-fit the flat-lay crop inside the island, letterboxed on its
      // dominant axis so the texture never stretches.
      const srcW = crop.x1 - crop.x0;
      const srcH = crop.y1 - crop.y0;
      const scale = Math.min(px.w / srcW, px.h / srcH);
      const dw = Math.round(srcW * scale);
      const dh = Math.round(srcH * scale);
      const dx = px.x + Math.round((px.w - dw) / 2);
      const dy = px.y + Math.round((px.h - dh) / 2);
      actx.save();
      actx.imageSmoothingQuality = "high";
      actx.drawImage(
        sprite,
        crop.x0 * 2,
        crop.y0 * 2,
        srcW * 2,
        srcH * 2,
        dx,
        dy,
        dw,
        dh
      );
      actx.restore();
      gctx.save();
      gctx.drawImage(sprite, crop.x0 * 2, crop.y0 * 2, srcW * 2, srcH * 2, dx, dy, dw, dh);
      gctx.restore();
      // UV cage overlay (guide only — never in the albedo)
      gctx.strokeStyle = "#0284C7";
      gctx.lineWidth = Math.max(2, size * 0.0014);
      gctx.strokeRect(px.x, px.y, px.w, px.h);
      gctx.fillStyle = "rgba(2,132,199,0.10)";
      gctx.fillRect(px.x, px.y, px.w, px.h);
      gctx.fillStyle = "#0369A1";
      gctx.font = `700 ${fontPx}px "JetBrains Mono", monospace`;
      gctx.fillText(island.key.toUpperCase(), px.x + 8, px.y + fontPx + 8);
      gctx.font = `500 ${fontPx - 2}px "JetBrains Mono", monospace`;
      gctx.fillText(
        `u ${island.rect.x.toFixed(3)}–${(island.rect.x + island.rect.w).toFixed(3)}  v ${island.rect.y.toFixed(3)}–${(
          island.rect.y + island.rect.h
        ).toFixed(3)}`,
        px.x + 8,
        px.y + fontPx * 2 + 10
      );
    }
  };
  ISLAND_ORDER.forEach(drawIsland);
  return { albedo, guide, size, islands };
}

/** Derive the full PBR texture set from an albedo canvas. */
export function texturesFromAlbedo(
  albedo: HTMLCanvasElement,
  guide: HTMLCanvasElement,
  meta: { islands: number; ms: number }
): KitTextureSet {
  const normalCanvas = deriveNormalMap(albedo, 1.35);
  const roughnessCanvas = deriveRoughnessMap(albedo);
  const albedoTexture = new THREE.CanvasTexture(albedo);
  albedoTexture.colorSpace = THREE.SRGBColorSpace;
  albedoTexture.flipY = false;
  albedoTexture.anisotropy = 8;

  const normalTexture = new THREE.CanvasTexture(normalCanvas);
  normalTexture.colorSpace = THREE.NoColorSpace;
  normalTexture.flipY = false;
  normalTexture.anisotropy = 8;

  const roughnessTexture = new THREE.CanvasTexture(roughnessCanvas);
  roughnessTexture.colorSpace = THREE.NoColorSpace;
  roughnessTexture.flipY = false;
  roughnessTexture.anisotropy = 8;

  for (const t of [albedoTexture, normalTexture, roughnessTexture]) {
    t.wrapS = THREE.ClampToEdgeWrapping;
    t.wrapT = THREE.ClampToEdgeWrapping;
    t.needsUpdate = true;
  }

  return {
    albedo: albedoTexture,
    normal: normalTexture,
    roughness: roughnessTexture,
    guide,
    canvases: { albedo, normal: normalCanvas, roughness: roughnessCanvas },
    stats: { size: albedo.width, ms: meta.ms, islands: meta.islands },
  };
}

/** Convenience: bake + convert for a single kit. */
export async function bakeKitTextures(req: BakeRequest): Promise<KitTextureSet> {
  const t0 = performance.now();
  const fontCss = req.fontCss ?? (await ensureFonts());
  const out = await composeAtlas({ ...req, fontCss });
  return texturesFromAlbedo(out.albedo, out.guide, {
    islands: out.islands.length,
    ms: performance.now() - t0,
  });
}

/** Front + back flat-lay element pair for a kit, harvested from the hidden pool. */
export function harvestFlatLays(kitId: KitId): {
  front: SVGSVGElement | null;
  back: SVGSVGElement | null;
} {
  const host = poolHost();
  const pick = (side: string) =>
    host.querySelector<SVGSVGElement>(`[data-sprite="${kitId}-${side}"] svg`) ??
    host.querySelector<SVGSVGElement>(`svg[data-flatlay="${kitId}-${side}"]`);
  return { front: pick("front"), back: pick("back") };
}

/**
 * Bake every kit once and memoise. The viewer calls this on mount / kit switch;
 * a second call for the same kit + size returns the cached set so orbiting and
 * camera changes never re-rasterise 600 × 640 artwork.
 */
const bakeCache = new Map<string, Promise<KitTextureSet>>();

export function bakedKit(kitId: KitId, size = 2048): Promise<KitTextureSet> {
  const key = `${kitId}@${size}`;
  const hit = bakeCache.get(key);
  if (hit) return hit;
  const job = (async () => {
    const sources = harvestFlatLays(kitId);
    if (!sources.front && !sources.back) {
      throw new Error(`sprite pool missing ${kitId} (mount <SpritePool /> first)`);
    }
    return bakeKitTextures({ kitId, size, sources });
  })();
  bakeCache.set(key, job);
  // a failed bake must not poison the cache
  job.catch(() => bakeCache.delete(key));
  return job;
}

export function clearBakeCache() {
  bakeCache.clear();
}

export const FLATLAY_POOL_ID = POOL_ID;
export const KIT_IDS: KitId[] = KITS_2627.map((k) => k.id);
export type { AtlasKind };
