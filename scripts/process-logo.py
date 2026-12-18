"""One-off brand asset processing (Pillow). Outputs are committed to the repo.

Usage:
  python -I -X utf8 scripts/process-logo.py "source-material/Avinya Astra Logo Design.png"

Outputs:
  src/assets/brand/logo-full.png|webp        full lockup, transparent background (light UI)
  src/assets/brand/logo-full-dark.png|webp   wordmark and tagline recoloured ivory (dark UI)
  src/assets/brand/logo-mark.png|webp        circular mark only, 1024 px
  src/assets/brand/wordmark.png|webp         "AVINYA ASTRA" only (mobile header, light)
  src/assets/brand/wordmark-dark.png|webp    same, ivory (mobile header, dark)
  public/icons/mark-{16,32,180,192,512}.png and public/favicon.ico

Prints the sampled brand-ink (wordmark) and brand-navy (tagline) colours.

Method:
  Text: alpha is derived from darkness against the white background, then the colour is
  un-premultiplied so anti-aliased edges carry no white fringe.
  Mark: the white swirl gaps inside the circle form the letter "A" and must stay white.
  The coloured shapes are found by saturation, then a morphological closing fills the narrow
  white gaps between them (round kernel via blur + threshold). The closed shape is the alpha. The wide outer white background
  is not filled, so it becomes transparent.
"""

import sys
from pathlib import Path
from statistics import median

from PIL import Image, ImageChops, ImageFilter

SRC = Path(sys.argv[1])
ROOT = Path(__file__).resolve().parent.parent
BRAND = ROOT / "src" / "assets" / "brand"
ICONS = ROOT / "public" / "icons"
IVORY = (251, 248, 240)
MARK_X1 = 700  # blank column band between mark (ends ~636) and wordmark (starts ~744)
CLOSE_RADIUS = 20  # px; bridges the narrow white gaps but not the outer background

BRAND.mkdir(parents=True, exist_ok=True)
ICONS.mkdir(parents=True, exist_ok=True)

im = Image.open(SRC).convert("RGB")
W, H = im.size
px = im.load()


def hexs(c):
    return "#%02X%02X%02X" % c


# ---- sample wordmark and tagline colours ---------------------------------
rows = [any(min(px[x, y]) < 150 for x in range(MARK_X1, W, 2)) for y in range(H)]
runs, start = [], None
for y, v in enumerate(rows + [False]):
    if v and start is None:
        start = y
    if not v and start is not None:
        if y - start > 10:
            runs.append((start, y))
        start = None
wordmark_rows, tagline_rows = runs[0], runs[-1]


def sample(y0, y1):
    cols = [px[x, y] for y in range(y0, y1) for x in range(MARK_X1, W) if max(px[x, y]) < 110]
    return tuple(int(median(c[i] for c in cols)) for i in range(3))


print("brand-ink", hexs(sample(*wordmark_rows)), "brand-navy", hexs(sample(*tagline_rows)))


# ---- text alpha -----------------------------------------------------------
def text_alpha(c):
    d = 255 - sum(c) / 3
    return max(0, min(255, int((d - 8) * 255 / 120)))


def unpremultiply(c, a):
    af = a / 255
    return tuple(max(0, min(255, round((c[i] - 255 * (1 - af)) / af))) for i in range(3))


# ---- mark alpha via a round closing of the coloured region ---------------
# Gaussian blur + threshold acts as a round dilation / erosion (no square-kernel corners).
mark_box = (0, 0, MARK_X1, H)
sat = im.crop(mark_box).convert("HSV").getchannel("S")
colour = sat.point(lambda s: 255 if s > 60 else 0)
dilated = colour.filter(ImageFilter.GaussianBlur(CLOSE_RADIUS)).point(lambda v: 255 if v > 20 else 0)
closed = dilated.filter(ImageFilter.GaussianBlur(CLOSE_RADIUS)).point(lambda v: 255 if v > 235 else 0)
# soft colour edge for anti-aliasing where the swirls meet the transparent outside
soft_colour = sat.point(lambda s: max(0, min(255, (s - 20) * 4)))
mark_alpha = ImageChops.lighter(closed.filter(ImageFilter.GaussianBlur(0.7)), soft_colour)

# ---- compose outputs ------------------------------------------------------
light = Image.new("RGBA", (W, H))
dark = Image.new("RGBA", (W, H))
lp, dp = light.load(), dark.load()
ma = mark_alpha.load()
for y in range(H):
    for x in range(W):
        c = px[x, y]
        if x < MARK_X1:
            a = ma[x, y]
            lp[x, y] = dp[x, y] = (*c, a)
        else:
            a = text_alpha(c)
            col = unpremultiply(c, a) if a else (0, 0, 0)
            lp[x, y] = (*col, a)
            dp[x, y] = (*IVORY, a)


def crop_alpha(img, pad=8):
    x0, y0, x1, y1 = img.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox()
    return img.crop(
        (max(0, x0 - pad), max(0, y0 - pad), min(img.width, x1 + pad), min(img.height, y1 + pad))
    )


def save(img, name):
    img.save(BRAND / f"{name}.png", optimize=True)
    img.save(BRAND / f"{name}.webp", quality=92)


save(crop_alpha(light), "logo-full")
save(crop_alpha(dark), "logo-full-dark")

y0, y1 = wordmark_rows
save(crop_alpha(light.crop((MARK_X1, y0 - 6, W, y1 + 6)), 4), "wordmark")
save(crop_alpha(dark.crop((MARK_X1, y0 - 6, W, y1 + 6)), 4), "wordmark-dark")

mark = crop_alpha(light.crop(mark_box), 4)
side = max(mark.size)
square = Image.new("RGBA", (side, side), (0, 0, 0, 0))
square.paste(mark, ((side - mark.width) // 2, (side - mark.height) // 2))
square = square.resize((1024, 1024), Image.LANCZOS)
save(square, "logo-mark")

for s in (16, 32, 192, 512):
    square.resize((s, s), Image.LANCZOS).save(ICONS / f"mark-{s}.png", optimize=True)
# apple-touch-icon must be opaque: mark on ivory with padding
touch = Image.new("RGBA", (180, 180), (*IVORY, 255))
touch.alpha_composite(square.resize((150, 150), Image.LANCZOS), (15, 15))
touch.convert("RGB").save(ICONS / "mark-180.png", optimize=True)
square.save(ROOT / "public" / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
print("done")
