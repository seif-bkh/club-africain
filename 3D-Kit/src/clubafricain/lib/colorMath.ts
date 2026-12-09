/* Color-space conversion utilities & clean SVG/PNG/JSON download helpers. */

export interface ColorMetrics {
  hex: string;
  rgb: [number, number, number];
  hsl: [number, number, number];
  cmyk: [number, number, number, number];
  linear: [number, number, number];
  isLight: boolean;
}

export function normalizeHex(input: string): string {
  const clean = input.trim().replace(/^#/, "");
  if (clean.length === 3) {
    return (
      "#" +
      clean
        .split("")
        .map((c) => c + c)
        .join("")
        .toUpperCase()
    );
  }
  if (/^[0-9a-fA-F]{6}$/.test(clean)) return "#" + clean.toUpperCase();
  return "#000000";
}

function srgbToLinear(c: number): number {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}

export function analyzeHex(raw: string): ColorMetrics {
  const hex = normalizeHex(raw);
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);

  // HSL
  const rn = r / 255,
    gn = g / 255,
    bn = b / 255;
  const max = Math.max(rn, gn, bn),
    min = Math.min(rn, gn, bn);
  let h = 0,
    s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h /= 6;
  }

  // CMYK
  const k = 1 - max;
  const c = k === 1 ? 0 : (1 - rn - k) / (1 - k);
  const m = k === 1 ? 0 : (1 - gn - k) / (1 - k);
  const y = k === 1 ? 0 : (1 - bn - k) / (1 - k);

  // Relative luminance (WCAG)
  const lr = srgbToLinear(r);
  const lg = srgbToLinear(g);
  const lb = srgbToLinear(b);
  const lum = 0.2126 * lr + 0.7152 * lg + 0.0722 * lb;

  return {
    hex,
    rgb: [r, g, b],
    hsl: [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)],
    cmyk: [
      Math.round(c * 100),
      Math.round(m * 100),
      Math.round(y * 100),
      Math.round(k * 100),
    ],
    linear: [
      Number(lr.toFixed(4)),
      Number(lg.toFixed(4)),
      Number(lb.toFixed(4)),
    ],
    isLight: lum > 0.38,
  };
}

export function formaMatSnippet(name: string, hex: string, roughness = 0.82): string {
  const { rgb } = analyzeHex(hex);
  const sr = (rgb[0] / 255).toFixed(3);
  const sg = (rgb[1] / 255).toFixed(3);
  const sb = (rgb[2] / 255).toFixed(3);
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "_");
  return `mat("${slug}", color=(${sr}, ${sg}, ${sb}), roughness=${roughness.toFixed(2)})`;
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

export function downloadTextFile(text: string, filename: string, mime = "text/plain;charset=utf-8") {
  downloadBlob(new Blob([text], { type: mime }), filename);
}

export function exportSvgElementAsSvg(svgEl: SVGSVGElement, filename: string) {
  const clone = svgEl.cloneNode(true) as SVGSVGElement;
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  clone.setAttribute("xmlns:xlink", "http://www.w3.org/1999/xlink");
  const serialized = new XMLSerializer().serializeToString(clone);
  downloadTextFile(
    `<?xml version="1.0" encoding="UTF-8"?>\n${serialized}`,
    filename,
    "image/svg+xml;charset=utf-8"
  );
}

export function exportSvgElementAsPng(
  svgEl: SVGSVGElement,
  filename: string,
  targetWidth = 1600,
  bgColor?: string
): Promise<void> {
  return new Promise((resolve, reject) => {
    const vb = svgEl.viewBox.baseVal;
    const aspect = vb && vb.width > 0 ? vb.height / vb.width : 1.15;
    const w = targetWidth;
    const h = Math.round(targetWidth * aspect);

    const clone = svgEl.cloneNode(true) as SVGSVGElement;
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    clone.setAttribute("width", String(w));
    clone.setAttribute("height", String(h));

    const data = new XMLSerializer().serializeToString(clone);
    const svgBlob = new Blob([data], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d")!;
      if (bgColor) {
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, w, h);
      }
      ctx.drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);
      canvas.toBlob((png) => {
        if (png) {
          downloadBlob(png, filename);
          resolve();
        } else {
          reject(new Error("PNG encoding failed"));
        }
      }, "image/png");
    };
    img.onerror = (e) => {
      URL.revokeObjectURL(url);
      reject(e);
    };
    img.src = url;
  });
}
