"""Turn the letter marks (TS, JS, PY, ...) into SVG path outlines.

VS Code draws file icons as images, so an SVG can't rely on a font being
installed: every letter mark has to be a plain path. This script reads Space
Grotesk (SIL Open Font License, see fonts/OFL.txt), sets it at Bold, and writes
src/letters.json: one centred path per label, in the icons' 24 x 24 grid.

Run it only when you add or change a label:

    python3 -m venv .venv && .venv/bin/pip install fonttools
    .venv/bin/python tools/letters.py path/to/SpaceGrotesk[wght].ttf

The font itself is not kept in the repo; get it from
https://github.com/google/fonts/tree/main/ofl/spacegrotesk
"""

import json
import sys
from pathlib import Path

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parent.parent
LABELS = json.loads((ROOT / "src" / "labels.json").read_text())

# Font size in grid units by label length, and tracking in grid units.
SIZE = {1: 10.5, 2: 9.0, 3: 7.0}
TRACKING = -0.2
CENTER = (12.0, 12.0)


def main(font_path):
    font = TTFont(font_path)
    if "fvar" in font:
        font = instantiateVariableFont(font, {"wght": 700})
    glyphs = font.getGlyphSet()
    cmap = font.getBestCmap()
    upm = font["head"].unitsPerEm
    cap = font["OS/2"].sCapHeight or 700

    out = {}
    for label in LABELS:
        size = SIZE[min(len(label), 3)]
        scale = size / upm

        def draw(pen):
            x = 0.0
            for ch in label:
                name = cmap[ord(ch)]
                # Font units are y-up; the SVG grid is y-down.
                tp = TransformPen(pen, (scale, 0, 0, -scale, x, 0))
                glyphs[name].draw(tp)
                x += glyphs[name].width * scale + TRACKING

        bounds = BoundsPen(glyphs)
        draw(bounds)
        x_min, _, x_max, _ = bounds.bounds
        # Centre the ink horizontally and the cap height vertically.
        dx = CENTER[0] - (x_min + x_max) / 2
        dy = CENTER[1] + cap * scale / 2

        svg = SVGPathPen(glyphs, ntos=lambda v: f"{v:.2f}".rstrip("0").rstrip("."))
        shifted = TransformPen(svg, (1, 0, 0, 1, dx, dy))
        draw(shifted)
        out[label] = svg.getCommands()

    dest = ROOT / "src" / "letters.json"
    dest.write_text(json.dumps(out, indent=2) + "\n")
    print(f"wrote {len(out)} labels to {dest.relative_to(ROOT)}")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
