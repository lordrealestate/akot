"""Renders the home page hero: a photo-like night skyline over water (computer-generated, not a photo).

Run: python3 src/hero.py
Writes site/assets/img/hero-skyline.jpg (2400 px) and hero-skyline-1400.jpg.
Style: cyan night sky with a violet edge, lit towers with cranes, warm lights along the shore,
haze, bloom and reflections in the water. Change SEED for a different city.
"""
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

SEED = 42
W, H = 2400, 1000
HZ = int(H * 0.79)          # shoreline
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "site", "assets", "img")
rng = np.random.default_rng(SEED)


def lerp(a, b, t):
    return a + (b - a) * t


def col(h):
    h = h.lstrip("#")
    return np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], dtype=np.float32)


# ---------- sky ----------
y = np.linspace(0, 1, H)[:, None, None]
x = np.linspace(0, 1, W)[None, :, None]
top, mid, low = col("#2c6f93"), col("#5fb2cb"), col("#a9e6ef")
sky = np.where(y < 0.55, lerp(top, mid, y / 0.55), lerp(mid, low, np.clip((y - 0.55) / 0.25, 0, 1)))
sky = np.broadcast_to(sky, (H, W, 3)).copy()
# violet and rose at the right edge, cooler blue at the far left
violet = col("#9f86d6")
rose = col("#e3a7c4")
tright = np.clip((x - 0.72) / 0.28, 0, 1) ** 1.6
sky = lerp(sky, lerp(violet, rose, np.clip(1 - y * 1.2, 0, 1)), tright * 0.85)
sky = lerp(sky, col("#1f5d86"), np.clip((0.25 - x) / 0.25, 0, 1) * 0.35 * (1 - y))

# soft cloud bands: blurred noise stretched sideways
noise = rng.random((H // 20, W // 120)).astype(np.float32)
cl = Image.fromarray((noise * 255).astype(np.uint8)).resize((W, H), Image.BICUBIC).filter(ImageFilter.GaussianBlur(40))
cl = np.asarray(cl, dtype=np.float32)[:, :, None] / 255.0
band = np.exp(-((y - 0.16) / 0.10) ** 2) + 0.7 * np.exp(-((y - 0.36) / 0.07) ** 2)
sky = lerp(sky, col("#d9f3f7"), np.clip((cl - 0.45) * 1.6, 0, 1) * band * 0.55)
sky = lerp(sky, col("#5a7f9c"), np.clip((0.55 - cl) * 1.4, 0, 1) * band * 0.35)

# city glow behind the skyline
glow = np.exp(-((y - HZ / H + 0.12) / 0.16) ** 2) * (0.55 + 0.45 * np.exp(-((x - 0.62) / 0.3) ** 2))
sky = lerp(sky, col("#c6f4f8"), glow * 0.55)
img = Image.fromarray(np.clip(sky, 0, 255).astype(np.uint8))

# ---------- city layers ----------
city = Image.new("RGBA", (W, H), (0, 0, 0, 0))
light = Image.new("RGB", (W, H), (0, 0, 0))          # bright things that bloom
dc = ImageDraw.Draw(city)
dl = ImageDraw.Draw(light)


def tower(x0, w, h, facade, haze, lit, warm, glass=False, crane=False, spire=False, flood=False):
    """Draw one building into the city layer, with its windows into the light layer."""
    x1, y1 = x0 + w, HZ - h
    f = lerp(col(facade), col("#8fd3e3"), haze)
    dc.rectangle([x0, y1, x1, HZ], fill=tuple(int(v) for v in f) + (255,))
    # vertical shading for depth
    for i in range(int(w)):
        t = i / max(w, 1)
        shade = (0.7 + 0.55 * t ** 2) if glass else (0.85 + 0.2 * t)
        c = np.clip(f * shade, 0, 255)
        dc.line([x0 + i, y1, x0 + i, HZ], fill=tuple(int(v) for v in c) + (255,))
    fh = max(4, int(rng.integers(6, 9) * (1 - haze * 0.3)))
    cols_n = max(2, int(w // rng.integers(5, 8)))
    cw = w / cols_n
    for fy in range(int(y1) + 6, HZ - 4, fh):
        row_on = rng.random() < 0.8
        for c_ in range(cols_n):
            if not row_on or rng.random() > lit:
                continue
            wx = x0 + c_ * cw + cw * 0.2
            ww = cw * 0.6
            r = rng.random()
            if r < warm:
                wc = col("#ffd79a") * (0.75 + rng.random() * 0.35)
            elif r < warm + 0.25:
                wc = col("#fff1d6") * (0.8 + rng.random() * 0.3)
            else:
                wc = col("#c9f6ff") * (0.7 + rng.random() * 0.4)
            wc = lerp(wc, col("#bfeaf2"), haze * 0.6) * (0.55 + 0.45 * rng.random())
            box = [wx, fy, wx + ww, fy + fh * 0.5]
            dc.rectangle(box, fill=tuple(int(v) for v in np.clip(wc, 0, 255)) + (255,))
            dl.rectangle(box, fill=tuple(int(v) for v in np.clip(wc * (0.22 * (1 - haze)), 0, 255)))
    if glass:  # floor bands on a curtain wall
        for fy in range(int(y1), HZ, fh * 3):
            dc.line([x0, fy, x1, fy], fill=(170, 230, 240, 90))
    top_y = y1
    if glass and rng.random() < 0.5 and not crane:   # a narrower crown on top
        cw2 = w * rng.uniform(0.5, 0.75); cx0 = x0 + (w - cw2) / 2; ch = h * rng.uniform(0.06, 0.12)
        dc.rectangle([cx0, y1 - ch, cx0 + cw2, y1], fill=tuple(int(v) for v in f * 0.95) + (255,))
        top_y = y1 - ch
    if spire:
        sx = x0 + w / 2
        dc.polygon([(sx - w * 0.12, y1), (sx + w * 0.12, y1), (sx, y1 - h * 0.35)], fill=tuple(int(v) for v in f * 0.9) + (255,))
        dc.line([sx, y1 - h * 0.35, sx, y1 - h * 0.48], fill=(180, 200, 210, 255), width=2)
        dl.ellipse([sx - 5, y1 - h * 0.48 - 5, sx + 5, y1 - h * 0.48 + 5], fill=(255, 90, 90))
    if crane:
        cx = x0 + w * rng.uniform(0.3, 0.7)
        mast = h * rng.uniform(0.12, 0.2)
        jib = w * rng.uniform(0.9, 1.5) * (1 if rng.random() > 0.5 else -1)
        steel = (210, 235, 240, 255)
        dc.line([cx, top_y, cx, top_y - mast], fill=steel, width=3)
        dc.line([cx - jib * 0.25, top_y - mast * 0.85, cx + jib, top_y - mast * 0.85], fill=steel, width=3)
        dc.line([cx, top_y - mast * 1.1, cx + jib * 0.7, top_y - mast * 0.85], fill=steel, width=1)
        dc.line([cx, top_y - mast * 1.1, cx - jib * 0.25, top_y - mast * 0.85], fill=steel, width=1)
        dc.line([cx + jib * 0.6, top_y - mast * 0.85, cx + jib * 0.6, top_y - mast * 0.3], fill=steel, width=1)
        dl.ellipse([cx - 4, top_y - mast * 1.1 - 4, cx + 4, top_y - mast * 1.1 + 4], fill=(255, 80, 80))
        dl.ellipse([cx + jib - 3, top_y - mast * 0.85 - 3, cx + jib + 3, top_y - mast * 0.85 + 3], fill=(255, 120, 120))
    if flood:  # work lights on top of a tower under construction, with a cyan aura
        dl.ellipse([x0 - w * 0.15, top_y - w * 0.25, x1 + w * 0.15, top_y + w * 0.2], fill=(18, 60, 70))
        for k in range(int(rng.integers(3, 6))):
            fx = x0 + rng.uniform(0.1, 0.9) * w
            dl.ellipse([fx - 9, top_y - 9, fx + 9, top_y + 9], fill=(235, 255, 255))
            dc.ellipse([fx - 3, top_y - 3, fx + 3, top_y + 3], fill=(255, 255, 255, 255))
        for fy in range(int(top_y), int(top_y + h * 0.25), 6):
            if rng.random() < 0.4:
                dc.line([x0, fy, x1, fy], fill=(200, 250, 255, 160))


# far layer: low, hazy blocks across the whole width
xx = -20
while xx < W:
    w = rng.uniform(40, 110)
    h = rng.uniform(60, 200)
    tower(xx, w, h, "#3d6f84", 0.6, 0.3, 0.3)
    xx += w + rng.uniform(-14, 4)

# mid layer
xx = -10
while xx < W:
    w = rng.uniform(55, 120)
    # keep the left side lower so the headline stays readable
    hmax = 330 if xx < W * 0.42 else 470
    h = rng.uniform(150, hmax)
    tower(xx, w, h, "#1d3f50", 0.3, 0.42, 0.35, glass=rng.random() < 0.4, crane=rng.random() < 0.15)
    xx += w + rng.uniform(-15, 30)

# front landmark towers, mostly in the centre and right
specs = [
    (0.08, 70, 300, dict(glass=True)),
    (0.30, 95, 420, dict(glass=True, crane=True, flood=True)),
    (0.36, 80, 380, dict()),
    (0.47, 90, 470, dict(glass=True)),
    (0.55, 110, 560, dict(crane=True, flood=True, glass=True)),
    (0.63, 85, 430, dict()),
    (0.71, 120, 640, dict(crane=True, flood=True, glass=True)),
    (0.79, 100, 520, dict(glass=True)),
    (0.86, 70, 470, dict(spire=True)),
    (0.92, 90, 360, dict()),
]
for fx, w, h, kw in specs:
    tower(W * fx, w, h, "#0f2633", 0.06, 0.5, 0.45, **kw)

# shoreline: low buildings, trees and warm street lights
ds = ImageDraw.Draw(city)
xx = 0
while xx < W:
    w = rng.uniform(25, 80)
    h = rng.uniform(15, 55)
    ds.rectangle([xx, HZ - h, xx + w, HZ], fill=(14, 30, 38, 255))
    for k in range(int(w // 10)):
        if rng.random() < 0.5:
            lx = xx + k * 10 + 3
            ly = HZ - h + rng.uniform(4, max(5, h - 6))
            c = (255, int(rng.uniform(150, 200)), int(rng.uniform(70, 120)))
            ds.rectangle([lx, ly, lx + 4, ly + 3], fill=c + (255,))
            dl.rectangle([lx, ly, lx + 4, ly + 3], fill=tuple(int(v * 0.6) for v in c))
    xx += w
for k in range(140):  # tree canopies along the promenade
    tx = rng.uniform(0, W)
    r = rng.uniform(8, 22)
    ds.ellipse([tx - r, HZ - r * 1.4, tx + r, HZ + 2], fill=(10, 24, 28, 255))
for k in range(220):  # warm street lamps with bloom
    lx = rng.uniform(0, W)
    ly = HZ - rng.uniform(2, 16)
    warm = (255, int(rng.uniform(150, 195)), int(rng.uniform(60, 110)))
    ds.ellipse([lx - 1.5, ly - 1.5, lx + 1.5, ly + 1.5], fill=warm + (255,))
    s = rng.uniform(2, 6)
    dl.ellipse([lx - s, ly - s, lx + s, ly + s], fill=tuple(int(v * 0.8) for v in warm))
for k in range(9):  # a few bright starburst lights
    lx = rng.uniform(0.05, 0.95) * W
    ly = HZ - rng.uniform(4, 30)
    dl.ellipse([lx - 4, ly - 4, lx + 4, ly + 4], fill=(255, 230, 190))
    dl.line([lx - 26, ly, lx + 26, ly], fill=(255, 210, 160), width=1)
    dl.line([lx, ly - 18, lx, ly + 18], fill=(255, 210, 160), width=1)

img = img.convert("RGBA")
img.alpha_composite(city)
img = img.convert("RGB")

# ---------- atmosphere: haze over the lower city ----------
arr = np.asarray(img, dtype=np.float32)
haze = np.exp(-((y[:, :, 0] - HZ / H + 0.02) / 0.09) ** 2)[:, :, None] * 0.35
arr = lerp(arr, col("#9fe2ee"), haze * np.ones((1, W, 1)))
arr[HZ:] = arr[HZ:]  # water is drawn next

# ---------- bloom ----------
L = light.filter(ImageFilter.GaussianBlur(3))
L2 = light.filter(ImageFilter.GaussianBlur(14))
L3 = light.filter(ImageFilter.GaussianBlur(45))
bloom = np.asarray(L, dtype=np.float32) * 0.8 + np.asarray(L2, dtype=np.float32) * 1.0 + np.asarray(L3, dtype=np.float32) * 1.9
arr = 255 - (255 - arr) * (255 - np.clip(bloom, 0, 255)) / 255  # screen blend

# ---------- water with reflections ----------
water_h = H - HZ
wy = np.linspace(0, 1, water_h)[:, None, None]
water = lerp(col("#2d6a82"), col("#0b2433"), wy ** 0.8) * np.ones((1, W, 1))
src = arr[HZ - water_h * 2:HZ][::-1]                     # mirror of the city above the shore
src = np.asarray(Image.fromarray(np.clip(src, 0, 255).astype(np.uint8)).resize((W, water_h), Image.BILINEAR), dtype=np.float32)
# ripples: shift each row sideways a little, then smear horizontally
for r_ in range(water_h):
    shift = int(np.sin(r_ * 0.55) * (2 + r_ * 0.05) + rng.normal(0, 1.2))
    src[r_] = np.roll(src[r_], shift, axis=0)
ref = np.asarray(Image.fromarray(np.clip(src, 0, 255).astype(np.uint8)).filter(ImageFilter.BoxBlur(2)).resize((W // 6, water_h)).resize((W, water_h), Image.BILINEAR), dtype=np.float32)
fade = np.clip(1 - wy * 1.15, 0, 1) * 0.55
waterpix = lerp(water, ref, fade)
# sparkle streaks under the brightest lights
bright = np.clip(bloom[HZ - 40:HZ].max(axis=0) / 255, 0, 1)
streak = (bright ** 1.5)[None, :, :] * np.exp(-wy[:, :, 0:1] * 3.5) * 120
waterpix = waterpix + streak * np.array([1.0, 0.9, 0.75])[None, None, :]
# fine horizontal ripple lines
lines = (rng.random((water_h, W // 40)) > 0.82).astype(np.float32)
lines = np.asarray(Image.fromarray((lines * 255).astype(np.uint8)).resize((W, water_h), Image.NEAREST), dtype=np.float32)[:, :, None] / 255
waterpix = waterpix + lines * 18 * (1 - wy)
arr[HZ:] = waterpix
# soft shoreline edge
arr[HZ - 1:HZ + 2] = lerp(arr[HZ - 1:HZ + 2], col("#0e2430"), 0.5)

# ---------- finish: gentle vignette and film grain ----------
vig = 1 - 0.28 * (((x[:, :, 0] - 0.55) / 0.75) ** 2 + ((y[:, :, 0] - 0.5) / 0.9) ** 2)
arr = arr * np.clip(vig, 0.6, 1)[:, :, None]
arr = arr + rng.normal(0, 3.0, arr.shape)
out = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))

os.makedirs(OUT, exist_ok=True)
out.save(os.path.join(OUT, "hero-skyline.jpg"), quality=82, optimize=True, progressive=True)
out.resize((1400, int(H * 1400 / W)), Image.LANCZOS).save(os.path.join(OUT, "hero-skyline-1400.jpg"), quality=80, optimize=True, progressive=True)
print("ok", os.path.getsize(os.path.join(OUT, "hero-skyline.jpg")) // 1024, "KB")
