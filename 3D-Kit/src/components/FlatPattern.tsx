import type { KitParams } from "../data/kitStandard";

/**
 * 5-Piece Raglan Football Shirt 2D Sewing Pattern & UV Atlas (in cm).
 * Driven directly by `KitParams` (flat perimeter widths & harmonic hem/collar drops),
 * representing the unfolded 2D UV panels onto which 2D kit artwork maps.
 */
export default function FlatPattern({ p }: { p: KitParams }) {
  const halfChest = p.flatChest * 0.5;
  const halfWaist = p.flatWaist * 0.5;
  const halfHem = p.flatHem * 0.5;
  const halfNeck = p.flatNeckWidth * 0.5;
  const L = p.totalHeight - p.collarHeight;
  const armpitY = 48.55 * (p.totalHeight / 73.0);
  const waistY = 24.5 * (p.totalHeight / 73.0);
  const frontDrop = p.neckHpsSeamZ - p.neckFrontSeamZ;
  const backDrop = Math.max(1.2, p.neckHpsSeamZ - p.neckBackSeamZ + 2.1);

  const BX = p.flatChest + 14; // X-offset of Back Panel

  const pt = (x: number, y: number) => `${x.toFixed(2)},${(-y).toFixed(2)}`;

  // Raglan torso panel (Front or Back): curved hem -> waist taper -> armpit -> curved raglan seam -> neck curve
  function buildTorsoPanel(neckDrop: number, hemCenterZ: number) {
    const hemSide = p.hemSideZ;
    const neckCollarX = halfNeck * 0.78;
    const neckN = 14;
    const neckPts: string[] = [];
    for (let i = 0; i <= neckN; i++) {
      const t = i / neckN;
      const x = neckCollarX * (1 - 2 * t);
      const y = L - neckDrop * Math.sqrt(Math.max(0, 1 - Math.pow(1 - 2 * t, 2)));
      neckPts.push(pt(x, y));
    }

    const hemN = 16;
    const hemPts: string[] = [];
    for (let i = 0; i <= hemN; i++) {
      const t = i / hemN;
      const x = -halfHem + 2 * halfHem * t;
      const u = (2 * t - 1);
      const y = hemCenterZ + (hemSide - hemCenterZ) * u * u;
      hemPts.push(pt(x, y));
    }

    // Smooth curved raglan armscye from armpit (halfChest, armpitY) to collar (neckCollarX, L - 0.18*neckDrop)
    const ragRight = `C ${pt(halfChest * 0.92, armpitY + (L - armpitY) * 0.42)} ${pt(
      neckCollarX + 4.8,
      L - 2.2
    )} ${neckPts[0]}`;
    const ragLeft = `C ${pt(-neckCollarX - 4.8, L - 2.2)} ${pt(
      -halfChest * 0.92,
      armpitY + (L - armpitY) * 0.42
    )} ${pt(-halfChest, armpitY)}`;

    return [
      `M ${pt(halfHem, hemSide)}`,
      `Q ${pt(halfWaist, waistY)} ${pt(halfChest, armpitY)}`,
      ragRight,
      ...neckPts.slice(1).map((np) => `L ${np}`),
      ragLeft,
      `Q ${pt(-halfWaist, waistY)} ${hemPts[0]}`,
      ...hemPts.slice(1).map((hp) => `L ${hp}`),
      "Z",
    ].join(" ");
  }

  // Raglan Saddle Sleeve flat pattern (with curved saddle horn reaching the collar!)
  function buildRaglanSleeve(cx: number, cy: number) {
    const cuffHalf = p.flatSleeveOpen * 0.5;
    const bicepHalf = cuffHalf * 1.24;
    const saddleHalf = 3.1; // ~6.2 cm saddle arc on collar
    const totalLen = p.sleeveOverarmLen + (p.acromionX - p.aNeck); // ~33.5 cm from collar to cuff!
    const underLen = 7.4 * (p.totalHeight / 73.0);
    const armholeDrop = totalLen - underLen;

    // Vertical orientation: top = collar saddle (y = cy), bottom = cuff (y = cy - totalLen)
    const yTop = cy;
    const yPit = cy - armholeDrop;
    const yCuff = cy - totalLen;

    return [
      `M ${pt(cx - saddleHalf, yTop)}`,
      `Q ${pt(cx, yTop + 0.7)} ${pt(cx + saddleHalf, yTop)}`,
      `C ${pt(cx + bicepHalf * 0.68, yTop - armholeDrop * 0.38)} ${pt(
        cx + bicepHalf * 0.95,
        yPit + 3.5
      )} ${pt(cx + bicepHalf, yPit)}`,
      `L ${pt(cx + cuffHalf, yCuff)}`,
      `L ${pt(cx - cuffHalf, yCuff)}`,
      `L ${pt(cx - bicepHalf, yPit)}`,
      `C ${pt(cx - bicepHalf * 0.95, yPit + 3.5)} ${pt(
        cx - bicepHalf * 0.68,
        yTop - armholeDrop * 0.38
      )} ${pt(cx - saddleHalf, yTop)}`,
      "Z",
    ].join(" ");
  }

  const sleeveTopY = -12;
  const sleeveTotalH = p.sleeveOverarmLen + (p.acromionX - p.aNeck);
  const collarCirc = 2 * p.flatNeckWidth + 4.0;

  const minX = -halfChest - 10;
  const maxX = BX + halfChest + 10;
  const minY = -(L + 10);
  const maxY = -(sleeveTopY - sleeveTotalH - 16);

  return (
    <svg
      viewBox={`${minX} ${minY} ${maxX - minX} ${maxY - minY}`}
      className="h-auto w-full"
      role="img"
      aria-label="5-piece Raglan Football Shirt 2D UV & Sewing Pattern"
    >
      <defs>
        <pattern id="uvgrid" width="5" height="5" patternUnits="userSpaceOnUse">
          <path d="M 5 0 L 0 0 0 5" fill="none" stroke="#e2e8f0" strokeWidth="0.14" />
        </pattern>
      </defs>
      <rect x={minX} y={minY} width={maxX - minX} height={maxY - minY} fill="url(#uvgrid)" rx="1.5" />

      {/* 1. FRONT PANEL */}
      <g>
        <path d={buildTorsoPanel(frontDrop, p.hemFrontZ)} fill="#ffffff" stroke="#1e293b" strokeWidth="0.38" />
        {/* Twin-needle hem stitch */}
        <path
          d={`M ${pt(-halfHem + 0.2, p.hemSideZ + 2.0)} Q ${pt(0, p.hemFrontZ * 2 - p.hemSideZ + 2.0)} ${pt(
            halfHem - 0.2,
            p.hemSideZ + 2.0
          )}`}
          fill="none"
          stroke="#94a3b8"
          strokeWidth="0.2"
          strokeDasharray="0.9 0.6"
        />
        {/* FIFA/UEFA UV Placement Zones: Crest, Maker, Sponsor */}
        <rect
          x={6.2}
          y={-(armpitY + 4.5)}
          width={7.8}
          height={8.2}
          rx={0.8}
          fill="#eef2ff"
          stroke="#6366f1"
          strokeWidth="0.22"
          strokeDasharray="0.9 0.6"
        />
        <rect
          x={-13.5}
          y={-(armpitY + 3.5)}
          width={6.8}
          height={4.8}
          rx={0.6}
          fill="#f8fafc"
          stroke="#94a3b8"
          strokeWidth="0.2"
          strokeDasharray="0.9 0.6"
        />
        <rect
          x={-14.5}
          y={-(armpitY - 6.0)}
          width={29.0}
          height={10.5}
          rx={0.8}
          fill="#f8fafc"
          stroke="#64748b"
          strokeWidth="0.22"
          strokeDasharray="1.1 0.7"
        />
        <line x1={0} y1={-(L - frontDrop)} x2={0} y2={-p.hemFrontZ} stroke="#cbd5e1" strokeWidth="0.18" strokeDasharray="1.2 1.0" />
      </g>

      {/* 2. BACK PANEL (Drop-Tail) */}
      <g transform={`translate(${BX} 0)`}>
        <path d={buildTorsoPanel(backDrop, p.hemBackZ)} fill="#ffffff" stroke="#1e293b" strokeWidth="0.38" />
        <path
          d={`M ${pt(-halfHem + 0.2, p.hemSideZ + 2.0)} Q ${pt(0, -p.hemSideZ + 2.0)} ${pt(
            halfHem - 0.2,
            p.hemSideZ + 2.0
          )}`}
          fill="none"
          stroke="#94a3b8"
          strokeWidth="0.2"
          strokeDasharray="0.9 0.6"
        />
        {/* Player Name & Squad Number UV Zones */}
        <rect
          x={-13.5}
          y={-(L - 10.5)}
          width={27.0}
          height={6.2}
          rx={0.6}
          fill="#f8fafc"
          stroke="#94a3b8"
          strokeWidth="0.2"
          strokeDasharray="0.9 0.6"
        />
        <rect
          x={-12.5}
          y={-(L - 19.5)}
          width={25.0}
          height={25.5}
          rx={0.8}
          fill="#eef2ff"
          stroke="#6366f1"
          strokeWidth="0.22"
          strokeDasharray="1.1 0.7"
        />
        <line x1={0} y1={-(L - backDrop)} x2={0} y2={0} stroke="#cbd5e1" strokeWidth="0.18" strokeDasharray="1.2 1.0" />
      </g>

      {/* 3. LEFT & RIGHT RAGLAN SLEEVES */}
      <path d={buildRaglanSleeve(0, sleeveTopY)} fill="#ffffff" stroke="#1e293b" strokeWidth="0.38" />
      <path d={buildRaglanSleeve(BX, sleeveTopY)} fill="#ffffff" stroke="#1e293b" strokeWidth="0.38" />
      {/* Cuff stitch lines */}
      <line
        x1={-p.flatSleeveOpen * 0.5 + 0.2}
        y1={-(sleeveTopY - sleeveTotalH + 2.0)}
        x2={p.flatSleeveOpen * 0.5 - 0.2}
        y2={-(sleeveTopY - sleeveTotalH + 2.0)}
        stroke="#94a3b8"
        strokeWidth="0.2"
        strokeDasharray="0.9 0.6"
      />
      <line
        x1={BX - p.flatSleeveOpen * 0.5 + 0.2}
        y1={-(sleeveTopY - sleeveTotalH + 2.0)}
        x2={BX + p.flatSleeveOpen * 0.5 - 0.2}
        y2={-(sleeveTopY - sleeveTotalH + 2.0)}
        stroke="#94a3b8"
        strokeWidth="0.2"
        strokeDasharray="0.9 0.6"
      />

      {/* 4. RIBBED CREW COLLAR BAND STRIP */}
      <rect
        x={BX * 0.5 - collarCirc * 0.5}
        y={-(sleeveTopY - sleeveTotalH - 6.5)}
        width={collarCirc}
        height={p.collarHeight * 1.4}
        rx={0.5}
        fill="#f8fafc"
        stroke="#1e293b"
        strokeWidth="0.32"
      />

      {/* LABELS */}
      <g fontSize="2.35" fill="#334155" fontFamily="ui-monospace, SFMono-Regular, monospace">
        <text x={0} y={-(L + 4.2)} textAnchor="middle" fontWeight="600">
          FRONT PANEL · {p.flatChest.toFixed(1)} cm flat ({(2 * p.aChest).toFixed(1)} cm 3D)
        </text>
        <text x={BX} y={-(L + 4.2)} textAnchor="middle" fontWeight="600">
          BACK PANEL · Drop-Tail {p.totalHeight.toFixed(1)} cm
        </text>
        <text x={10.1} y={-(armpitY - 0.6)} textAnchor="middle" fontSize="1.85" fill="#4f46e5">
          CREST
        </text>
        <text x={-10.1} y={-(armpitY - 0.5)} textAnchor="middle" fontSize="1.75" fill="#64748b">
          LOGO
        </text>
        <text x={0} y={-(armpitY - 12.0)} textAnchor="middle" fontSize="2.0" fill="#475569">
          SPONSOR UV ZONE
        </text>
        <text x={BX} y={-(L - 14.3)} textAnchor="middle" fontSize="1.85" fill="#64748b">
          NAME
        </text>
        <text x={BX} y={-(L - 33.2)} textAnchor="middle" fontSize="2.15" fill="#4f46e5">
          #10 UV ZONE
        </text>
        <text x={0} y={-(sleeveTopY - sleeveTotalH - 3.6)} textAnchor="middle">
          LEFT RAGLAN SLEEVE · cuff {p.flatSleeveOpen.toFixed(1)} cm
        </text>
        <text x={BX} y={-(sleeveTopY - sleeveTotalH - 3.6)} textAnchor="middle">
          RIGHT RAGLAN SLEEVE · saddle {sleeveTotalH.toFixed(1)} cm
        </text>
        <text x={BX * 0.5} y={-(sleeveTopY - sleeveTotalH - 12.2)} textAnchor="middle" fontSize="2.1" fill="#475569">
          1x1 RIB CREW COLLAR · {collarCirc.toFixed(1)} × {p.collarHeight.toFixed(1)} cm
        </text>
      </g>
    </svg>
  );
}
