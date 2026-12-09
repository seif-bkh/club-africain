import type { RearEdition } from "../lib/matchBackMath";

export function RearEditionSelect({ edition, onChange }: { edition: RearEdition; onChange: (edition: RearEdition) => void }) {
  return (
    <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#42454C]">
      Back edition
      <select
        value={edition}
        onChange={(event) => onChange(event.target.value === "shop" ? "shop" : "match")}
        className="rounded-lg border border-[#DCDAD3] bg-white px-2.5 py-1.5 text-xs font-bold text-[#111214] focus-visible:outline-2 focus-visible:outline-[#C81018]"
      >
        <option value="match">Match back</option>
        <option value="shop">Shop back</option>
      </select>
    </label>
  );
}