/* --------------------------------------------------------------------------
 * Hidden sprite pool — one `KitTextureSource` per kit / side.
 *
 * The approved artwork stays React so it stays reactive to the kit data; the
 * baker serialises these SVGs, rasterises them once and caches the atlas.
 * Nothing is drawn here, so no layout cost beyond the initial mount.
 * -------------------------------------------------------------------------- */

import { useEffect, useState } from "react";
import { KitTextureSource } from "../clubafricain/components/KitTextureSource";
import { KITS_2627, type KitId } from "../clubafricain/lib/kits";
import { FLATLAY_POOL_ID } from "../lib/kitTextures";

export default function SpritePool({ onReady }: { onReady?: () => void }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    // let the SVGs commit before the first bake reads them
    const id = window.requestAnimationFrame(() => {
      setMounted(true);
      onReady?.();
    });
    return () => window.cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      id={FLATLAY_POOL_ID}
      aria-hidden="true"
      data-ready={mounted ? "1" : "0"}
      style={{
        position: "fixed",
        left: "-99999px",
        top: 0,
        width: 600,
        height: 640,
        overflow: "hidden",
        pointerEvents: "none",
        opacity: 0,
      }}
    >
      {KITS_2627.map((kit) =>
        (["front", "back"] as const).map((side) => (
          <div key={`${kit.id}-${side}`} data-sprite={`${kit.id}-${side}`}>
            <KitTextureSource kit={kit} side={side} />
          </div>
        ))
      )}
    </div>
  );
}

export type { KitId };
