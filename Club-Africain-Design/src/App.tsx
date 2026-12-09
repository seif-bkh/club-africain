import { useCallback, useMemo, useState } from "react";
import { Header, type StudioTab } from "./components/Header";
import { KitStudioView } from "./components/KitStudioView";
import { CrestLabView } from "./components/CrestLabView";
import { PaletteView } from "./components/PaletteView";
import { PatternLabView } from "./components/PatternLabView";
import { AtlasView } from "./components/AtlasView";
import {
  DEFAULT_JERSEY_LAYERS,
  DEFAULT_PATTERN_PARAMS,
  type JerseyLayerFlags,
  type JerseyPatternParams,
} from "./components/JerseyFlatLay";
import {
  KITS_2627,
  type KitColorOverrides,
  type KitId,
  type MatId,
} from "./lib/kits";

function makeDefaultColors(): Record<KitId, KitColorOverrides> {
  return {
    home: { ...KITS_2627[0].defaultColors },
    away: { ...KITS_2627[1].defaultColors },
    third: { ...KITS_2627[2].defaultColors },
  };
}

export default function App() {
  const [activeTab, setActiveTab] = useState<StudioTab>("atlas");
  const [selectedMode, setSelectedMode] = useState<"all" | KitId>("all");
  const [colorsByKit, setColorsByKit] = useState<Record<KitId, KitColorOverrides>>(makeDefaultColors);
  const [layers, setLayers] = useState<JerseyLayerFlags>(DEFAULT_JERSEY_LAYERS);
  const [params, setParams] = useState<JerseyPatternParams>(DEFAULT_PATTERN_PARAMS);
  const [matId, setMatId] = useState<MatId>("d65");
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    window.clearTimeout((notify as unknown as { t?: number }).t);
    (notify as unknown as { t?: number }).t = window.setTimeout(() => setToast(null), 2400);
  }, []);

  const handleColorChange = useCallback(
    (kitId: KitId, key: keyof KitColorOverrides, hex: string) => {
      setColorsByKit((prev) => ({
        ...prev,
        [kitId]: { ...prev[kitId], [key]: hex },
      }));
    },
    []
  );

  const handleResetKitColors = useCallback((kitId: KitId) => {
    const spec = KITS_2627.find((k) => k.id === kitId)!;
    setColorsByKit((prev) => ({
      ...prev,
      [kitId]: { ...spec.defaultColors },
    }));
  }, []);

  const handleResetAllColors = useCallback(() => {
    setColorsByKit(makeDefaultColors());
  }, []);

  const handleToggleLayer = useCallback((key: keyof JerseyLayerFlags) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const handleParamChange = useCallback((key: keyof JerseyPatternParams, value: number) => {
    setParams((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleResetParams = useCallback(() => {
    setParams(DEFAULT_PATTERN_PARAMS);
    notify("Pattern parameters restored to official 26/27 baseline");
  }, [notify]);

  const hasCustomColors = useMemo(
    () =>
      KITS_2627.some(
        (k) => JSON.stringify(colorsByKit[k.id]) !== JSON.stringify(k.defaultColors)
      ),
    [colorsByKit]
  );

  const handleOpenKitFromPalette = useCallback((kitId: KitId) => {
    setSelectedMode(kitId);
    setActiveTab("kits");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleOpenAtlas = useCallback(() => {
    setActiveTab("atlas");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F3F2EE] text-[#111214]">
      <Header activeTab={activeTab} onTab={setActiveTab} hasCustomColors={hasCustomColors} />

      <main className="flex-1 mx-auto w-full max-w-[1540px] px-4 sm:px-6 lg:px-8 py-7 sm:py-9">
        {activeTab === "kits" && (
          <KitStudioView
            selectedMode={selectedMode}
            onSelectMode={setSelectedMode}
            colorsByKit={colorsByKit}
            onColorChange={handleColorChange}
            onResetKitColors={handleResetKitColors}
            layers={layers}
            onToggleLayer={handleToggleLayer}
            params={params}
            onParamChange={handleParamChange}
            onResetParams={handleResetParams}
            matId={matId}
            onMatChange={setMatId}
            onOpenAtlas={handleOpenAtlas}
            onNotify={notify}
          />
        )}

        {activeTab === "crest" && <CrestLabView onNotify={notify} />}

        {activeTab === "palette" && (
          <PaletteView
            colorsByKit={colorsByKit}
            onColorChange={handleColorChange}
            onResetAllColors={handleResetAllColors}
            params={params}
            onOpenKit={handleOpenKitFromPalette}
            onNotify={notify}
          />
        )}

        {activeTab === "patterns" && (
          <PatternLabView
            colorsByKit={colorsByKit}
            params={params}
            onParamChange={handleParamChange}
            onResetParams={handleResetParams}
          />
        )}

        {activeTab === "atlas" && (
          <AtlasView
            colorsByKit={colorsByKit}
            layers={layers}
            params={params}
            onNotify={notify}
          />
        )}
      </main>

      <footer className="border-t border-[#DFDDD6] bg-[#ECEAE4] mt-10">
        <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-[#5D5F66]">
          <span>LEFRI9I ATELIER · Club Africain 1920 · Bab Jedid, Tunis</span>
          <span>
            2026/27 Kelme Collection · References sourced from{" "}
            <a
              href="https://clubafricain.com/shop"
              target="_blank"
              rel="noreferrer"
              className="text-[#111214] underline decoration-[#C81018]/60 hover:text-[#C81018]"
            >
              clubafricain.com/shop
            </a>
          </span>
          <span>Phase 01: 2D complete · Phase 02: UV Texture Atlas</span>
        </div>
      </footer>

      {toast && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[70] rounded-full bg-[#111214] text-white px-4 py-2 text-xs font-semibold shadow-2xl border border-white/15">
          ✓ {toast}
        </div>
      )}
    </div>
  );
}
