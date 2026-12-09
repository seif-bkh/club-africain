"""Rebuild the Home & Away shoulder lion contour data from official 26/27 shop photos.

One-time authoring tool, not a runtime dependency. Requires numpy and
opencv-python-headless. The app consumes the committed TypeScript result.

Sources (https://clubafricain.com/shop):
  1. Front lion head (dead-flat neutral studio flat-lay, zero red lighting bounce):
     maillot-exterieur-gris-26-27-kids -> 3-01M8EWGHHVCRDN7TS365G9KQT3.jpg (864x864)
     Crop: x=125..294, y=160..339 (170x180) saved at src/assets/refs/away-flatlay-lion.jpg
     Cross-verified against Home flat-lay (2-01M8EWG4WGF64Z1HXRTNF2J1YY.jpg) and
     adult macro DSC00089.jpg (same 3-tone posterized sublimation plates).
  2. Back flowing lion mane (adult Away rear photo, red bounce removed via G/B luma):
     maillot-exterieur-gris-26-27 -> 1791283416957-4.jpg (1600x1600)
     Crop: x=325..514, y=610..989 (190x380) saved at src/assets/refs/away-back-mane.jpg
"""

from pathlib import Path
import json

import cv2
import numpy as np


ROOT = Path(__file__).resolve().parent.parent
FRONT_SOURCE = ROOT / "src/assets/refs/away-flatlay-lion.jpg"
BACK_SOURCE = ROOT / "src/assets/refs/away-back-mane.jpg"
OUTPUT = ROOT / "src/data/sleeveLionContours.ts"

# Upscale factor for smooth sub-pixel contour extraction on the 170x180 front crop
FRONT_SCALE = 3


def extract_contours(
    mask: np.ndarray,
    eps: float,
    min_outer_area: float,
    min_hole_area: float,
) -> list[list[int]]:
    contours, hierarchy = cv2.findContours(mask, cv2.RETR_TREE, cv2.CHAIN_APPROX_NONE)
    if hierarchy is None:
        return []
    result: list[list[int]] = []
    for i, contour in enumerate(contours):
        area = abs(cv2.contourArea(contour))
        parent = hierarchy[0][i][3]
        if area < (min_hole_area if parent >= 0 else min_outer_area):
            continue
        approx = cv2.approxPolyDP(contour, eps, closed=True).reshape(-1, 2)
        if len(approx) >= 3:
            result.append(approx.flatten().astype(int).tolist())
    return result


def trace_front() -> dict:
    image = cv2.imread(str(FRONT_SOURCE))
    if image is None or image.shape[:2] != (180, 170):
        raise RuntimeError("Missing or unexpected 170x180 away-flatlay-lion.jpg crop")

    w_up, h_up = 170 * FRONT_SCALE, 180 * FRONT_SCALE
    up = cv2.resize(image, (w_up, h_up), interpolation=cv2.INTER_CUBIC)
    # Bilateral smoothing removes JPEG ringing while keeping sharp posterized plate edges
    filt = cv2.bilateralFilter(up, d=7, sigmaColor=24, sigmaSpace=18)
    gray = cv2.cvtColor(filt, cv2.COLOR_BGR2GRAY)

    # Exact upper-sleeve lion zone polygon in 1x crop pixels
    # Follows shoulder top seam, armscye curve, and semicircular lower arch
    roi_poly_1x = np.array(
        [
            [136, 9],
            [118, 22],
            [94, 40],
            [66, 60],
            [43, 77],
            [45, 84],
            [70, 127],
            [70, 138],
            [82, 146],
            [104, 150],
            [127, 150],
            [146, 145],
            [152, 124],
            [156, 84],
            [151, 46],
            [141, 19],
        ],
        dtype=np.int32,
    )
    roi = np.zeros(gray.shape, dtype=np.uint8)
    cv2.fillPoly(roi, [roi_poly_1x * FRONT_SCALE], 255)

    # Exclude Natilait patch strictly by spatial wedge in lower-left corner
    nat_poly_1x = np.array(
        [[0, 72], [44, 77], [73, 126], [42, 152], [0, 135]], dtype=np.int32
    )
    nat_mask = np.zeros(gray.shape, dtype=np.uint8)
    cv2.fillPoly(nat_mask, [nat_poly_1x * FRONT_SCALE], 255)

    white_bg = (gray > 224).astype(np.uint8) * 255
    valid = cv2.bitwise_and(roi, cv2.bitwise_not(cv2.bitwise_or(nat_mask, white_bg)))

    # Smooth base silhouette enclosing the entire lion zone (extending gently under Natilait corner
    # so the upper-sleeve mid-tone arch stays unbroken even when sleeve badges are hidden)
    cap_poly_1x = np.array(
        [
            [136, 8],
            [116, 22],
            [90, 41],
            [62, 62],
            [36, 82],
            [24, 93],
            [38, 118],
            [56, 136],
            [78, 147],
            [106, 151],
            [132, 150],
            [147, 144],
            [153, 122],
            [157, 84],
            [151, 45],
            [141, 18],
        ],
        dtype=np.int32,
    )

    # Trimodal histogram valleys verified directly on away-flatlay-lion.jpg:
    #   Peak 1 (dark shadow ink):   64..71  |  Valley 1: 88
    #   Peak 2 (mid slate base):   112..119 |  Valley 2: 145
    #   Peak 3 (light highlight):  168..175
    t_dark, t_light = 88, 145
    k_small = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3))
    dark_mask = ((gray < t_dark) & (valid > 0)).astype(np.uint8) * 255
    light_mask = ((gray > t_light) & (valid > 0)).astype(np.uint8) * 255
    dark_mask = cv2.morphologyEx(dark_mask, cv2.MORPH_OPEN, k_small)
    light_mask = cv2.morphologyEx(light_mask, cv2.MORPH_OPEN, k_small)

    # Fine eps=1.05 at 3x (~0.35 px native) & low min area preserves every whisker follicle dot & sharp mane spike
    dark_contours = extract_contours(
        dark_mask, eps=1.05, min_outer_area=14, min_hole_area=12
    )
    light_contours = extract_contours(
        light_mask, eps=1.05, min_outer_area=20, min_hole_area=12
    )

    valid_count = max(1, int(np.sum(valid > 0)))
    return {
        "width": w_up,
        "height": h_up,
        "nativeWidth": 170,
        "nativeHeight": 180,
        "sourceCrop": "x=125..294, y=160..339 from 864x864 flat-lay (3-01M8EWGHHVCRDN7TS365G9KQT3.jpg)",
        "thresholds": [t_dark, t_light],
        "darkCoverage": round(float(np.sum(dark_mask > 0) / valid_count), 4),
        "lightCoverage": round(float(np.sum(light_mask > 0) / valid_count), 4),
        "capPolygon": (cap_poly_1x * FRONT_SCALE).flatten().astype(int).tolist(),
        "roiPolygon": (roi_poly_1x * FRONT_SCALE).flatten().astype(int).tolist(),
        "darkContours": dark_contours,
        "lightContours": light_contours,
    }


def trace_back() -> dict:
    image = cv2.imread(str(BACK_SOURCE))
    if image is None or image.shape[:2] != (380, 190):
        raise RuntimeError("Missing or unexpected 190x380 away-back-mane.jpg crop")

    # Use green/blue-weighted luminance so the crimson studio backdrop bounce does not skew greys
    b, g, _r = cv2.split(image)
    luma = (0.55 * g.astype(np.float32) + 0.45 * b.astype(np.float32)).astype(np.uint8)
    filt = cv2.bilateralFilter(luma, d=7, sigmaColor=22, sigmaSpace=16)

    # Slow vertical illumination normalization across the hanging sleeve
    illumination = cv2.GaussianBlur(filt, (0, 0), 55)
    norm = np.clip(
        filt.astype(np.float32) / np.maximum(illumination.astype(np.float32), 20.0) * 110.0,
        0,
        255,
    ).astype(np.uint8)

    # Flowing mane polygon excluding red backdrop, circular Boga badge, and torso armscye seam
    roi_poly = np.array(
        [
            [98, 22],
            [80, 48],
            [54, 128],
            [40, 198],
            [50, 200],
            [68, 220],
            [76, 255],
            [70, 290],
            [46, 330],
            [92, 344],
            [138, 326],
            [164, 304],
            [172, 272],
            [152, 180],
            [132, 110],
            [110, 48],
        ],
        dtype=np.int32,
    )
    roi = np.zeros(luma.shape, dtype=np.uint8)
    cv2.fillPoly(roi, [roi_poly], 255)

    t_dark, t_light = 84, 134
    k_small = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3))
    dark_mask = ((norm < t_dark) & (roi > 0)).astype(np.uint8) * 255
    light_mask = ((norm > t_light) & (roi > 0)).astype(np.uint8) * 255
    dark_mask = cv2.morphologyEx(dark_mask, cv2.MORPH_OPEN, k_small)
    light_mask = cv2.morphologyEx(light_mask, cv2.MORPH_OPEN, k_small)

    dark_contours = extract_contours(
        dark_mask, eps=0.75, min_outer_area=16, min_hole_area=12
    )
    light_contours = extract_contours(
        light_mask, eps=0.75, min_outer_area=18, min_hole_area=12
    )

    roi_count = max(1, int(np.sum(roi > 0)))
    return {
        "width": 190,
        "height": 380,
        "sourceCrop": "x=325..514, y=610..989 from 1600x1600 adult back (1791283416957-4.jpg)",
        "thresholds": [t_dark, t_light],
        "darkCoverage": round(float(np.sum(dark_mask > 0) / roi_count), 4),
        "lightCoverage": round(float(np.sum(light_mask > 0) / roi_count), 4),
        "roiPolygon": roi_poly.flatten().astype(int).tolist(),
        "darkContours": dark_contours,
        "lightContours": light_contours,
    }


def main() -> None:
    front = trace_front()
    back = trace_back()
    payload = {"front": front, "back": back}

    OUTPUT.write_text(
        """/* Reference-derived 3-tone lion shoulder & flowing back-mane silhouettes
 * traced from official Club Africain 2026/27 Kelme product photography.
 * Generated by scripts/traceSleeveLionReference.py; do not edit by hand.
 * Runtime geometry fits each contour with corner-aware cubic Bezier curves
 * using the same clamped Hermite-tangent rule as the Third kit.
 */
export const SLEEVE_LION_CONTOURS = """
        + json.dumps(payload, separators=(",", ":"))
        + " as const;\n",
        encoding="utf-8",
    )

    fp = sum(len(c) // 2 for c in front["darkContours"] + front["lightContours"])
    bp = sum(len(c) // 2 for c in back["darkContours"] + back["lightContours"])
    print(
        f"Saved {OUTPUT.relative_to(ROOT)} ({OUTPUT.stat().st_size} B)\n"
        f"  front: dark={len(front['darkContours'])} light={len(front['lightContours'])} pts={fp} "
        f"cov=({front['darkCoverage']}, {front['lightCoverage']})\n"
        f"  back : dark={len(back['darkContours'])} light={len(back['lightContours'])} pts={bp} "
        f"cov=({back['darkCoverage']}, {back['lightCoverage']})"
    )


if __name__ == "__main__":
    main()
