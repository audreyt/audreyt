#!/usr/bin/env python3
"""Outline exact zh-TW hero nameplate ('唐鳳') from Matsunoha into src/svg/nameplate-zh.svg.

Per justfont's universal contract, font files are not hosted on the server; only
exact-string vector outlines are embedded as SVG artwork alongside live .sr-only/print text.
"""

from __future__ import annotations

from pathlib import Path

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[1]
FONT_PATH = Path.home() / "Library" / "Fonts" / "matsunoha-tc-1.0.otf"
OUT_SVG = ROOT / "src" / "svg" / "nameplate-zh.svg"
TEXT = "唐鳳"
TRACKING_EM = 0.06


def main() -> None:
    if not FONT_PATH.exists():
        raise FileNotFoundError(f"Missing Matsunoha font: {FONT_PATH}")

    font = TTFont(FONT_PATH)
    upm = font["head"].unitsPerEm
    cmap = font.getBestCmap()
    glyph_set = font.getGlyphSet()
    hmtx = font["hmtx"]

    x_cursor = 0.0
    tracking = upm * TRACKING_EM
    paths: list[str] = []

    all_xmin = float("inf")
    all_ymin = float("inf")
    all_xmax = float("-inf")
    all_ymax = float("-inf")

    for i, ch in enumerate(TEXT):
        gname = cmap.get(ord(ch))
        if not gname:
            raise ValueError(f"Glyph for {ch!r} not found in {FONT_PATH.name}")
        adv_w, _ = hmtx[gname]

        # Flip Y-up font coords into SVG Y-down coords and translate by x_cursor
        transform = (1, 0, 0, -1, x_cursor, 0)

        bpen = BoundsPen(glyph_set)
        glyph_set[gname].draw(TransformPen(bpen, transform))
        if bpen.bounds is not None:
            xmin, ymin, xmax, ymax = bpen.bounds
            all_xmin = min(all_xmin, xmin)
            all_ymin = min(all_ymin, ymin)
            all_xmax = max(all_xmax, xmax)
            all_ymax = max(all_ymax, ymax)

        spen = SVGPathPen(glyph_set)
        glyph_set[gname].draw(TransformPen(spen, transform))
        d = spen.getCommands()
        if d:
            paths.append(d)

        x_cursor += adv_w + (tracking if i < len(TEXT) - 1 else 0.0)

    pad = round(upm * 0.025, 2)
    vx = round(all_xmin - pad, 2)
    vy = round(all_ymin - pad, 2)
    vw = round((all_xmax - all_xmin) + pad * 2, 2)
    vh = round((all_ymax - all_ymin) + pad * 2, 2)

    combined_d = " ".join(paths)
    svg = (
        f'<svg class="nameplate-svg" viewBox="{vx} {vy} {vw} {vh}" '
        f'fill="currentColor" xmlns="http://www.w3.org/2000/svg" '
        f'aria-hidden="true" focusable="false">'
        f'<path d="{combined_d}"/>'
        f"</svg>\n"
    )
    OUT_SVG.write_text(svg, encoding="utf-8")
    print(f"wrote {OUT_SVG.relative_to(ROOT)} ({len(svg.encode('utf-8')):,} B, viewBox={vx} {vy} {vw} {vh})")


if __name__ == "__main__":
    main()
