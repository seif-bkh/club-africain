/* --------------------------------------------------------------------------
 * The one scale that governs both files.
 *
 * Until now the 2D package and the 3D kit each carried their own idea of how
 * big a drawing unit is. That is why the collar print looked smeared and why
 * the sleeve hoops did not continue the body's stripes: each atlas island was
 * resampled to a rectangle whose aspect did not match its source crop.
 *
 * This module is the single source of truth, and everything else derives from
 * it:
 *
 *   1. DRAWING -> CENTIMETRES  (`UNITS_PER_CM`)
 *      Anchored on the body length, the one dimension both files state
 *      outright. The approved flat-lay draws the hem at row 598 and the
 *      high-point shoulder at row 56 — 542 units — for the same 73.0 cm body
 *      the forma shell builds. So 1 cm of garment = 542 / 73.0 units.
 *
 *   2. CENTIMETRES -> ATLAS  (`ATLAS_PER_UNIT`)
 *      A uniform packing constant. Every island rectangle is its source crop
 *      multiplied by this number, so the atlas holds one physical scale: a
 *      square centimetre of shirt occupies the same number of texels wherever
 *      it is printed. Because rect aspect then equals crop aspect, the
 *      compositor's aspect-fit becomes an exact identity and nothing can be
 *      stretched on the way in. `aspectError()` proves it.
 *
 *   3. The shell is built from the drawing (`GARMENT_*`), not the other way
 *      round, and `tools/conformance.mjs` scores the result.
 *
 * WHAT THE MEASUREMENTS SAY (keep these honest; they are the acceptance test)
 *   torso   drawing half at the chest 18.32 cm  vs shell projected 19.70 cm
 *           -> the shell is 7.5% wide. Consistent with depth: art is 1 u = 1 cm
 *              implies 25.5 cm front-to-back at row 120 against 25.4 cm built.
 *   collar  drawing 8.35 cm tall (+24% correction) vs ring 7.8 cm 
 *   tape    drawing 4.85 cm tall              vs ring 2.0 cm  (-59%)
 *   silhouette  drawing W/H 1.010 vs shell 0.829 — NOT a width defect. The
 *           flat-lay splays the sleeves out flat from the armpit; the shell
 *           hangs them at 18.8 deg abduction. Inflating the chest to 125 cm to
 *           match the outline would wreck the torso and break the shell maths,
 *           so the discrepancy is reported rather than absorbed.
 * -------------------------------------------------------------------------- */

/** Flat-lay row (SVG user units, y down) of the high-point shoulder. */
export const ROW_HPS = 56;
/** Flat-lay row of the front hem. */
export const ROW_HEM = 598;
/** Flat-lay row of the back hem (drop tail). */
export const ROW_HEM_BACK = 576;

/** Body length the design was drawn for, in cm (forma `bodyLength`). */
export const GARMENT_BODY_CM = 73.0;

/** Drawing units per centimetre of real garment — the shared scale. */
export const UNITS_PER_CM = (ROW_HEM - ROW_HPS) / GARMENT_BODY_CM; // 7.4247 u/cm

/** Centimetres per drawing unit. */
export const CM_PER_UNIT = 1 / UNITS_PER_CM;

/**
 * The drawing is horizontally compressed relative to a true flat pattern: at
 * 1 u = 1 cm it gives a 36.6 cm chest half against 65.7 cm of fabric round the
 * back. The shell is stretched to its true 50.2 cm flat chest, so the drawing
 * under-reaches the side seam by this factor when mapped by silhouette width.
 * Kept as an explicit constant so the UV table does not silently absorb it.
 */
export const DRAWING_CHEST_HALF_CM = 18.32;
export const SHELL_CHEST_HALF_CM = 19.70;

/**
 * Atlas fraction per drawing unit. `rect = crop * ATLAS_PER_UNIT`.
 *
 * Chosen to fill a square sheet without overlap: the widest run is
 * torso (0.308) + torso-back (0.308) + sleeve face (0.300) + trim (0.124), plus
 * three gutters — 1.072 at 1e-3, so 0.9e-3 lands at 0.965 with margin. Texel
 * density at 2048 is then ~1.84 px per drawing unit (2.1 px/cm), which the
 * torso's ~1.5 u/cm hoop detail still resolves.
 */
export const ATLAS_PER_UNIT = 0.0009;

/** A square centimetre of shirt occupies this many atlas fractions. */
export const ATLAS_PER_CM = ATLAS_PER_UNIT * UNITS_PER_CM;

/** Height of the shell's shoulder-to-hem band, in cm. */
export const SHELL_BODY_CM = 71.4;

/* ------------------------------ conversions ------------------------------ */

/** Centimetres above the hem -> flat-lay row. */
export const cmToRow = (cm: number, hemRow = ROW_HEM) => hemRow - cm * UNITS_PER_CM;

/** Flat-lay row -> centimetres above the hem. */
export const rowToCm = (row: number, hemRow = ROW_HEM) => (hemRow - row) / UNITS_PER_CM;

/** Centimetres from the centreline -> drawing units from x = 300. */
export const cmToUnits = (cm: number) => cm * UNITS_PER_CM;

/** Drawing units from x = 300 -> centimetres from the centreline. */
export const unitsToCm = (units: number) => units * CM_PER_UNIT;

/** Drawing units per centimetre, measured on the vertical axis. */
export const unitsPerCmY = UNITS_PER_CM;

/* ------------------------------- atlas maths ----------------------------- */

export interface Crop {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
}

/**
 * Size an atlas island from its source crop so island and crop share one
 * aspect and one physical scale.
 */
export function islandSize(crop: Crop) {
  return {
    w: (crop.x1 - crop.x0) * ATLAS_PER_UNIT,
    h: (crop.y1 - crop.y0) * ATLAS_PER_UNIT,
  };
}

/**
 * Scale-error of an island, as a fraction. 0 means the artwork is resampled
 * isotropically (a square cm of shirt stays square); positive means the print
 * is stretched horizontally relative to vertically.
 */
export function aspectError(crop: Crop, rect: { w: number; h: number }) {
  const sx = rect.w / (crop.x1 - crop.x0); // atlas fraction per drawing unit, u
  const sy = rect.h / (crop.y1 - crop.y0); // atlas fraction per drawing unit, v
  return sx / sy - 1;
}
