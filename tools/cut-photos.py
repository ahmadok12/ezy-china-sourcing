"""Cut a 2 by 2 photo grid into the four photos of a category page.

Usage: python3 tools/cut-photos.py <category-slug> <grid-image>
Writes assets/img/detail/<slug>-1.webp to -4.webp at 756 by 504. Needs Pillow.
"""
import sys
from pathlib import Path
from PIL import Image, ImageOps

slug, src = sys.argv[1], sys.argv[2]
out = Path(__file__).resolve().parent.parent / 'assets/img/detail'
if not (out.parents[2] / f'{slug}.html').exists():
    sys.exit(f'Unknown category: {slug}')
im = Image.open(src).convert('RGB')
w, h = im.size


def gutter(axis):
    """Edges of the white dividing line nearest the middle, or the exact middle if there is none."""
    size, other = (w, h) if axis == 'x' else (h, w)
    strip = im.convert('L').resize((w, 64) if axis == 'x' else (64, h), Image.BOX)
    px = strip.load()
    white = lambda i: min(px[i, j] if axis == 'x' else px[j, i] for j in range(64)) > 225
    mid, reach = size // 2, size // 25
    hits = [i for i in range(mid - reach, mid + reach) if white(i)]
    return (hits[0], hits[-1] + 1) if hits else (mid, mid)


(x1, x2), (y1, y2) = gutter('x'), gutter('y')
trim = max(3, w // 300)  # drops the soft edge beside the line
boxes = [(0, 0, x1, y1), (x2, 0, w, y1), (0, y2, x1, h), (x2, y2, w, h)]
for n, (l, t, r, b) in enumerate(boxes, 1):
    panel = im.crop((l + trim, t + trim, r - trim, b - trim))
    ImageOps.fit(panel, (756, 504), Image.LANCZOS).save(out / f'{slug}-{n}.webp', quality=80)
    print(f'{slug}-{n}.webp from {panel.width} by {panel.height}')
