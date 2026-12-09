import { ExternalLink, LayoutGrid, Layers, Palette, ShieldCheck, Shirt } from "lucide-react";
import { ClubAfricainCrest } from "./ClubAfricainCrest";

export type StudioTab = "kits" | "crest" | "palette" | "patterns" | "atlas";

interface Props {
  activeTab: StudioTab;
  onTab: (tab: StudioTab) => void;
  hasCustomColors: boolean;
}

const TABS: { id: StudioTab; label: string; code: string; icon: typeof Shirt; badge?: string }[] = [
  { id: "kits", label: "2D Kit Flat-Lays", code: "01", icon: Shirt },
  { id: "crest", label: "Crest Lab", code: "02", icon: ShieldCheck },
  { id: "palette", label: "True Palette", code: "03", icon: Palette },
  { id: "patterns", label: "Detail & Patterns", code: "04", icon: Layers },
  { id: "atlas", label: "UV Atlas", code: "05", icon: LayoutGrid, badge: "PHASE 02" },
];

export function Header({ activeTab, onTab, hasCustomColors }: Props) {
  return (
    <header className="sticky top-0 z-50 bg-[#101114] text-[#F5F4F0] border-b border-white/10">
      <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between gap-4">
          {/* Brand lockup with authentic silver-star crest */}
          <button
            onClick={() => onTab("kits")}
            className="flex min-w-0 items-center gap-3 text-left group cursor-pointer"
          >
            <ClubAfricainCrest
              width={28}
              height={42}
              red="#E40615"
              white="#FFFFFF"
              starColor="#B4BCBA"
              metallicStar
              showStar
              showOuterDieCut
              className="shrink-0 transition-transform group-hover:scale-105"
            />
            <div className="min-w-0 leading-none">
              <div className="flex items-center gap-2">
                <span className="font-display font-black tracking-tight text-[15px] sm:text-base">
                  LEFRI9I ATELIER
                </span>
                <span className="hidden sm:inline-block rounded px-1.5 py-0.5 bg-[#E40615]/20 border border-[#E40615]/40 font-mono text-[9.5px] font-bold tracking-wider text-[#FF6B74]">
                  26/27 KELME
                </span>
              </div>
              <div className="truncate font-mono text-[10px] tracking-[0.22em] text-white/50 mt-1">
                <span className="sm:hidden">CLUB AFRICAIN / KIT STUDIO</span>
                <span className="hidden sm:inline">CLUB AFRICAIN · 2D BRAND & KIT STUDIO</span>
              </div>
            </div>
          </button>

          {/* Primary Studio Navigation (desktop) */}
          <nav className="hidden md:flex items-center gap-1 bg-white/[0.04] p-1 rounded-xl border border-white/10">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => onTab(t.id)}
                  className={`relative flex items-center gap-2 px-3.5 py-2 rounded-lg text-[12.5px] font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-[#F5F4F0] text-[#101114] shadow-sm"
                      : "text-white/65 hover:text-white hover:bg-white/[0.06]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{t.label}</span>
                  {t.badge && (
                    <span
                      className={`rounded px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-wider ${
                        active ? "bg-[#E40615] text-white" : "bg-[#E40615]/25 text-[#FF858D]"
                      }`}
                    >
                      {t.badge}
                    </span>
                  )}
                  {t.id === "palette" && hasCustomColors && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E40615]" title="Custom palette active" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right status & source link */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => onTab("atlas")}
              className="hidden xl:flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 hover:bg-emerald-400/20 px-3 py-1 font-mono text-[10px] text-emerald-300 transition cursor-pointer"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              2D ✓ · PHASE 02 UV ATLAS
            </button>
            <a
              href="https://clubafricain.com/shop"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.05] px-3 py-1.5 font-mono text-[11px] text-white/80 hover:text-white hover:border-white/35 transition"
            >
              <span className="hidden sm:inline">clubafricain.com/shop</span>
              <span className="sm:hidden">Shop</span>
              <ExternalLink className="w-3 h-3 opacity-70" />
            </a>
          </div>
        </div>

        {/* Mobile scrollable tab bar */}
        <div className="flex md:hidden items-center gap-1.5 pb-2.5 overflow-x-auto">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => onTab(t.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${
                  active ? "bg-[#F5F4F0] text-[#101114]" : "text-white/65 bg-white/[0.05]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
                {t.badge && (
                  <span className="rounded bg-[#E40615] px-1 py-0.5 font-mono text-[8.5px] font-bold text-white">
                    {t.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
