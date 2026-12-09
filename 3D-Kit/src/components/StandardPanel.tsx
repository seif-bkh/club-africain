import { useMemo, useState } from "react";
import { seamContinuity } from "../lib/formaScript";
import type { FormaInvariants } from "forma-3d";
import {
  METRICS,
  METRIC_LABEL,
  SOURCES,
  OUTLIER_BAND_CM,
  metricStats,
  mathematicalDeductions,
  type KitParams,
} from "../data/kitStandard";

interface Props {
  p: KitParams;
  parts: Record<string, FormaInvariants>;
  script: string;
}

type Tab = "deductions" | "standard" | "manifold";

export default function StandardPanel({ p, parts, script }: Props) {
  const [tab, setTab] = useState<Tab>("deductions");
  const stats = metricStats();
  // Live geometric measurement of the shoulder seam (crease angle, loop corners, torso shoulder slope).
  const continuity = useMemo(() => seamContinuity(p), [p]);
  const deductions = mathematicalDeductions(p, continuity);
  const partEntries = Object.entries(parts);

  return (
    <div className="space-y-4">
      {/* Tab Bar */}
      <div className="flex flex-wrap gap-1 rounded-xl bg-slate-100 p-1">
        {(
          [
            { id: "deductions", label: `Mathematical Deductions (${deductions.length})` },
            { id: "standard", label: "Adult M Size Standard" },
            { id: "manifold", label: "Forma-3D Invariants & Code" },
          ] as { id: Tab; label: string }[]
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`flex-1 rounded-lg px-3 py-2 text-xs font-semibold tracking-wide transition ${
              tab === t.id
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: MATHEMATICAL DEDUCTIONS */}
      {tab === "deductions" && (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2 rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 text-center">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-emerald-800">Seam crease (max)</div>
              <div className="mt-0.5 font-mono text-sm text-slate-500 line-through">{continuity.legacyMaxDeg.toFixed(1)}°</div>
              <div className="font-mono text-lg font-bold text-emerald-700">{continuity.g1MaxDeg.toFixed(1)}°</div>
            </div>
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-emerald-800">Seam crease (mean)</div>
              <div className="mt-0.5 font-mono text-sm text-slate-500 line-through">{continuity.legacyMeanDeg.toFixed(1)}°</div>
              <div className="font-mono text-lg font-bold text-emerald-700">{continuity.g1MeanDeg.toFixed(1)}°</div>
            </div>
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-emerald-800">Torso shoulder slope</div>
              <div className="mt-0.5 font-mono text-sm text-slate-500">design {p.shoulderSlopeDeg.toFixed(1)}°</div>
              <div className="font-mono text-lg font-bold text-emerald-700">{continuity.torsoShoulderSlopeDeg.toFixed(1)}°</div>
            </div>
            <p className="col-span-3 text-[11px] leading-snug text-emerald-900/80">
              Crease = angle between the torso normal and the sleeve normal along the visible raglan seam
              (0° = perfectly smooth join). Struck-through values are the previous construction measured on the same body.
            </p>
          </div>
          {deductions.map((d) => (
            <div
              key={d.index}
              className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 transition hover:border-slate-300 hover:bg-white"
            >
              <div className="flex items-baseline gap-2.5">
                <span className="rounded bg-slate-900 px-1.5 py-0.5 font-mono text-[11px] font-bold text-white">
                  {d.index}
                </span>
                <h4 className="text-sm font-semibold text-slate-900">{d.title}</h4>
              </div>
              <div className="mt-2 overflow-x-auto rounded-lg bg-slate-900 px-3 py-2 font-mono text-xs text-indigo-200">
                {d.equation}
              </div>
              <div className="mt-2 font-mono text-xs font-semibold text-emerald-700">
                {d.evaluated}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{d.deduction}</p>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: ANTHROPOMETRIC SIZE STANDARD */}
      {tab === "standard" && (
        <div className="space-y-4">
          <p className="text-xs leading-relaxed text-slate-600">
            Synthesized from published Adult M football jersey size charts (1 in = 2.54 cm). Values more than{" "}
            <span className="font-mono font-semibold">±{OUTLIER_BAND_CM.toFixed(0)} cm</span> from the median
            are rejected as casual-cut outliers before computing the standard mean.
          </p>

          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-3 py-2.5">Point of Measure</th>
                  <th className="px-3 py-2.5">Football Sources (cm)</th>
                  <th className="px-3 py-2.5 text-right">Standard</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {METRICS.map((m) => {
                  const st = stats[m];
                  return (
                    <tr key={m} className="align-top">
                      <td className="px-3 py-2 font-medium text-slate-800">{METRIC_LABEL[m]}</td>
                      <td className="px-3 py-2 text-slate-500">
                        {st.kept.map((k) => `${k.short} ${k.v.toFixed(1)}`).join(" · ")}
                        {st.rejected.length > 0 && (
                          <div className="mt-0.5 text-rose-500 line-through">
                            {st.rejected.map((k) => `${k.short} ${k.v.toFixed(1)}`).join(" · ")}
                          </div>
                        )}
                      </td>
                      <td className="px-3 py-2 text-right font-mono font-semibold text-slate-900">
                        {st.value.toFixed(1)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* 2D Flat vs 3D Ramanujan Solved Table */}
          <div className="rounded-xl border border-indigo-100 bg-indigo-50/50 p-3.5">
            <div className="text-xs font-semibold text-indigo-950">
              2D Flat Pattern Width vs Solved 3D Projected Width (Ramanujan Conservation)
            </div>
            <div className="mt-2 grid grid-cols-3 gap-2 text-center font-mono text-xs">
              <div className="rounded-lg bg-white p-2 shadow-2xs">
                <div className="text-[10px] font-sans uppercase text-slate-400">Chest</div>
                <div className="mt-0.5 text-slate-700">{p.flatChest.toFixed(1)} flat</div>
                <div className="font-bold text-indigo-700">{(2 * p.aChest).toFixed(1)} 3D</div>
              </div>
              <div className="rounded-lg bg-white p-2 shadow-2xs">
                <div className="text-[10px] font-sans uppercase text-slate-400">Waist</div>
                <div className="mt-0.5 text-slate-700">{p.flatWaist.toFixed(1)} flat</div>
                <div className="font-bold text-indigo-700">{(2 * p.aWaist).toFixed(1)} 3D</div>
              </div>
              <div className="rounded-lg bg-white p-2 shadow-2xs">
                <div className="text-[10px] font-sans uppercase text-slate-400">Hem</div>
                <div className="mt-0.5 text-slate-700">{p.flatHem.toFixed(1)} flat</div>
                <div className="font-bold text-indigo-700">{(2 * p.aHem).toFixed(1)} 3D</div>
              </div>
            </div>
          </div>

          <details className="text-xs text-slate-500">
            <summary className="cursor-pointer font-medium text-slate-700">
              View all {SOURCES.length} reference charts
            </summary>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {SOURCES.map((s) => (
                <li key={s.name}>
                  <span className="font-medium text-slate-700">{s.name}</span> — {s.detail}
                </li>
              ))}
            </ul>
          </details>
        </div>
      )}

      {/* TAB 3: FORMA-3D MANIFOLD INVARIANTS & SCRIPT */}
      {tab === "manifold" && (
        <div className="space-y-4">
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left font-mono text-xs">
              <thead className="bg-slate-50 font-sans text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-3 py-2">Part</th>
                  <th className="px-3 py-2 text-right">Verts</th>
                  <th className="px-3 py-2 text-right">Tris</th>
                  <th className="px-3 py-2 text-center">Watertight</th>
                  <th className="px-3 py-2 text-right">Size (cm)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {partEntries.map(([name, inv]) => (
                  <tr key={name}>
                    <td className="px-3 py-2 font-semibold text-slate-800">{name}</td>
                    <td className="px-3 py-2 text-right text-slate-600">{inv.verts.toLocaleString()}</td>
                    <td className="px-3 py-2 text-right text-slate-600">{inv.tris.toLocaleString()}</td>
                    <td className="px-3 py-2 text-center">
                      <span
                        className={`inline-block rounded px-1.5 py-0.5 text-[10px] font-bold ${
                          inv.watertight && inv.non_manifold_edges === 0
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-rose-100 text-rose-800"
                        }`}
                      >
                        {inv.watertight ? `WT=ok NM=${inv.non_manifold_edges}` : "OPEN"}
                      </span>
                    </td>
                    <td className="px-3 py-2 text-right text-slate-500">
                      {inv.size.map((s) => s.toFixed(1)).join(" × ")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs text-slate-500">
              <span className="font-medium text-slate-700">Live Forma-Pipe Source ({(script.length / 1024).toFixed(1)} KB)</span>
              <span>Z-up · strict=true · units("cm")</span>
            </div>
            <pre className="max-h-72 overflow-auto rounded-xl bg-slate-900 p-3 font-mono text-[11px] leading-relaxed text-slate-200">
              {script.slice(0, 4200)}
              {script.length > 4200 ? `\n... [${(script.length - 4200).toLocaleString()} more chars of parametric sheet coordinates]` : ""}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
