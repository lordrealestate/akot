"""Renders the home page hero: a photo-like modern villa at dusk with a lit pool
(computer-generated with numpy and Pillow, not a photo).

Run: python3 src/villa.py
Writes site/assets/img/hero-villa.jpg (2400 px) and hero-villa-1400.jpg.
Style: dusk sky (blue to peach), white and grey two-storey villa with timber soffits,
warm interiors, glass balcony, wall lights, white umbrellas and loungers, tall trees,
a turquoise pool with reflections. The house sits on the right so the headline has room.
"""
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

SEED = 7
W, H = 2400, 1000
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "site", "assets", "img")
rng = np.random.default_rng(SEED)


def col(h):
    h = h.lstrip("#")
    return np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], dtype=np.float32)


def lerp(a, b, t):
    return a + (b - a) * t


def vgrad(w, h, stops):
    """Vertical gradient image from [(t, '#hex'), ...]."""
    t = np.linspace(0, 1, max(h, 1))
    ts = [s[0] for s in stops]
    cs = np.array([col(s[1]) for s in stops])
    rows = np.stack([np.interp(t, ts, cs[:, i]) for i in range(3)], -1)
    return np.broadcast_to(rows[:, None, :], (max(h, 1), max(w, 1), 3)).copy()


def paste(base, arr, x0, y0, poly=None, alpha=1.0):
    """Paste an RGB float array at (x0, y0), clipped by an optional polygon (canvas coords)."""
    h, w = arr.shape[:2]
    img = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))
    m = Image.new("L", (w, h), 0)
    d = ImageDraw.Draw(m)
    if poly is None:
        d.rectangle([0, 0, w, h], fill=int(255 * alpha))
    else:
        d.polygon([(px - x0, py - y0) for px, py in poly], fill=int(255 * alpha))
    base.paste(img, (int(x0), int(y0)), m)


def noise(h, w, scale, s=1.0):
    n = rng.random((max(2, h // scale), max(2, w // scale))).astype(np.float32)
    im = Image.fromarray((n * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC)
    return np.asarray(im, dtype=np.float32) / 255 * s


# ---------------- sky ----------------
sky = vgrad(W, H, [(0, "#2f5fa8"), (0.22, "#5b8fd0"), (0.4, "#93b8e2"), (0.52, "#e9c3b0"), (0.6, "#f4a36c"), (1, "#f0a06a")])
x = np.linspace(0, 1, W)[None, :, None]
y = np.linspace(0, 1, H)[:, None, None]
# the warm sunset glow sits on the left, the sky turns bluer to the right
warm = np.exp(-((x - 0.12) / 0.32) ** 2) * np.exp(-((y - 0.58) / 0.2) ** 2)
sky = lerp(sky, np.broadcast_to(col("#ffb074"), sky.shape), warm * 0.55)
sky = lerp(sky, np.broadcast_to(col("#3a6fb8"), sky.shape), np.clip((x - 0.45) / 0.55, 0, 1) * np.clip(1 - y / 0.62, 0, 1) * 0.45)
clouds = noise(H, W, 90) * noise(H, W, 30, 1)
cl = np.clip((clouds - 0.25) * 2, 0, 1)[..., None] * np.exp(-((y - 0.45) / 0.12) ** 2)
sky = lerp(sky, np.broadcast_to(col("#f6d2c0"), sky.shape), cl * 0.35)
img = Image.fromarray(np.clip(sky, 0, 255).astype(np.uint8))
light = Image.new("RGB", (W, H), (0, 0, 0))   # bright things that bloom
dl = ImageDraw.Draw(light)
soft = Image.new("RGB", (W, H), (0, 0, 0))    # wide soft glows (light cones, pools of light)
ds = ImageDraw.Draw(soft)
d = ImageDraw.Draw(img)
GROUND = 668  # where the house meets the terrace

# ---------------- trees (behind the house) ----------------
def fbm(h, w, scales=(48, 22, 10, 4), weights=(0.45, 0.28, 0.17, 0.1)):
    return sum(noise(h, w, sc, wt) for sc, wt in zip(scales, weights))


def paste_mask(base, arr, x0, y0, mask):
    im = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))
    mk = Image.fromarray((np.clip(mask, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.7))
    base.paste(im, (int(x0), int(y0)), mk)


def tree(cx, base, height, spread, shade, rim=None):
    """Tree with a ragged canopy made from fractal noise inside a few soft lobes, plus trunk and branches."""
    w, h = int(spread * 3.2), int(height)
    x0, y0 = int(cx - w / 2), int(base - h)
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    env = np.zeros((h, w), np.float32)
    for k in range(int(rng.integers(7, 12))):
        lx = w / 2 + rng.normal(0, spread * 0.5)
        ly = h * rng.uniform(0.1, 0.62)
        rx, ry = spread * rng.uniform(0.3, 0.6), h * rng.uniform(0.1, 0.2)
        env = np.maximum(env, np.exp(-(((xx - lx) / rx) ** 2 + ((yy - ly) / ry) ** 2)))
    n = fbm(h, w)
    n2 = noise(h, w, 2, 1)
    m = np.clip((env * 0.95 + n * 0.7 + n2 * 0.12 - 0.98) * 10, 0, 1)
    tm = Image.new("L", (w, h), 0)
    td = ImageDraw.Draw(tm)
    tx = w / 2
    td.line([(tx, h), (tx + rng.uniform(-12, 12), h * 0.3)], fill=255, width=max(3, int(height * 0.022)))
    tmask = np.asarray(tm, np.float32) / 255 * np.clip((yy / h - 0.35) * 4, 0, 1)
    m = np.maximum(m, tmask * 0.95)
    c = shade[None, None, :] * (0.55 + 0.7 * n[..., None] + 0.15 * n2[..., None])
    if rim is not None:
        top = np.clip(1 - yy / (h * 0.5), 0, 1)[..., None]
        c = lerp(c, rim[None, None, :], top * 0.25 * n[..., None])
    paste_mask(img, c, x0, y0, m)


for k in range(26):   # far, hazy treeline
    cx = rng.uniform(-50, W + 50)
    tree(cx, GROUND - 20, rng.uniform(160, 300), rng.uniform(50, 110), col("#55626b"))
img = img.filter(ImageFilter.GaussianBlur(1.2))
d = ImageDraw.Draw(img)
for cx, hgt, sp in [(1450, 560, 120), (1600, 600, 140), (1780, 520, 120), (1960, 610, 150), (2120, 560, 130),
                    (2290, 640, 150), (2400, 560, 120), (1100, 470, 110), (300, 360, 110), (120, 330, 100), (560, 300, 90)]:
    tree(cx, GROUND, hgt, sp, col("#24312b"), col("#6f86a8"))

# ---------------- the villa ----------------
WHITE = col("#eef0f1")
WHITE_SH = col("#c9cfd6")
GREY = col("#5a6068")
GREY_D = col("#3d4249")


def interior(w, h, glow=1.0):
    """Warm lit room seen through glass: gradient, furniture shapes, lamps, glass reflection."""
    a = vgrad(w, h, [(0, "#f6cf8f"), (0.55, "#e9a865"), (1, "#a8693a")]) * glow
    a *= (0.85 + 0.3 * noise(h, w, 40))[..., None]
    im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
    di = ImageDraw.Draw(im)
    # back wall, art, furniture
    for k in range(int(w // 140) + 1):
        fx = rng.uniform(0, w)
        fw = rng.uniform(60, 160)
        fh = h * rng.uniform(0.18, 0.32)
        c = tuple(int(v) for v in col("#5b3a24") * rng.uniform(0.6, 1.1))
        di.rounded_rectangle([fx, h - fh - h * 0.05, fx + fw, h - h * 0.05], 6, fill=c)
    for k in range(int(w // 380)):
        ax = rng.uniform(0, w - 60)
        di.rectangle([ax, h * 0.22, ax + rng.uniform(40, 80), h * 0.42], fill=tuple(int(v) for v in col("#8c5a3c") * rng.uniform(0.8, 1.05)))
    for k in range(int(w // 220) + 1):
        lx = rng.uniform(20, w - 20)
        di.line([(lx, 0), (lx, h * 0.25)], fill=(60, 40, 25), width=2)
        di.ellipse([lx - 9, h * 0.25 - 4, lx + 9, h * 0.25 + 8], fill=(255, 238, 200))
    a = np.asarray(im, dtype=np.float32)
    # glass reflection of the dusk sky, stronger at the top
    ref = vgrad(w, h, [(0, "#7fa2cf"), (1, "#f0b483")])
    t = np.linspace(0.35, 0.05, h)[:, None, None]
    diag = (np.add.outer(np.arange(h), np.arange(w)) % 420 < 140)[..., None] * 0.08
    return lerp(a, ref, t + diag)


def window_wall(x0, y0, x1, y1, panes, glow=1.0, frame="#2b2e33"):
    w, h = int(x1 - x0), int(y1 - y0)
    paste(img, interior(w, h, glow), x0, y0)
    ds.rectangle([x0, y0, x1, y1], fill=(60, 38, 12))
    fc = tuple(int(v) for v in col(frame))
    d.rectangle([x0, y0, x1, y1], outline=fc, width=5)
    for k in range(1, panes):
        px = x0 + (x1 - x0) * k / panes
        d.line([(px, y0), (px, y1)], fill=fc, width=4)
    # ceiling downlights inside
    for k in range(panes):
        px = x0 + (x1 - x0) * (k + 0.5) / panes
        dl.ellipse([px - 6, y0 + 6, px + 6, y0 + 14], fill=(255, 220, 160))


def slab(x0, x1, ytop, ybot, soffit_depth, lights=True):
    """White cantilevered slab with a timber soffit and downlights underneath."""
    sh = vgrad(int(x1 - x0), int(ybot - ytop), [(0, "#fbfbfb"), (0.15, "#eef0f2"), (1, "#cfd4da")])
    paste(img, sh, x0, ytop)
    d.line([(x0, ybot - 1), (x1, ybot - 1)], fill=(150, 156, 164), width=2)
    sw, sd = int(x1 - x0 - 20), int(soffit_depth)
    wood = vgrad(sw, sd, [(0, "#7a3f1c"), (1, "#c2773f")])
    grain = noise(sd, sw, 3, 1)[..., None] * 0.18 + np.sin(np.arange(sw) / 3.0)[None, :, None] * 0.04
    paste(img, wood * (0.9 + grain), x0 + 10, ybot, poly=[(x0, ybot), (x1, ybot), (x1 - 20, ybot + sd), (x0 + 20, ybot + sd)])
    if lights:
        n = int((x1 - x0) // 150)
        for k in range(n):
            px = x0 + 60 + (x1 - x0 - 120) * k / max(1, n - 1)
            py = ybot + sd * 0.55
            dl.ellipse([px - 9, py - 4, px + 9, py + 4], fill=(255, 236, 200))
            d.ellipse([px - 6, py - 3, px + 6, py + 3], fill=(255, 245, 225))
            # soft light pool spreading below
            ds.polygon([(px - 8, py), (px + 8, py), (px + 60, py + 150), (px - 60, py + 150)], fill=(45, 30, 12))


def sconce(px, py, hgt=70):
    d.rectangle([px - 6, py - 10, px + 6, py + 10], fill=(40, 42, 46))
    ds.polygon([(px - 5, py - 10), (px + 5, py - 10), (px + 24, py - hgt), (px - 24, py - hgt)], fill=(150, 100, 45))
    ds.polygon([(px - 5, py + 10), (px + 5, py + 10), (px + 24, py + hgt), (px - 24, py + hgt)], fill=(150, 100, 45))
    dl.ellipse([px - 5, py - 14, px + 5, py - 6], fill=(255, 220, 160))
    dl.ellipse([px - 5, py + 6, px + 5, py + 14], fill=(255, 220, 160))


def cladding(x0, y0, x1, y1, c=GREY):
    a = vgrad(int(x1 - x0), int(y1 - y0), [(0, "#6b727b"), (1, "#4c5259")])
    a *= (1 - 0.12 * (np.arange(int(x1 - x0)) % 14 < 2))[None, :, None]
    paste(img, a, x0, y0)


# left single-storey wing (further back, smaller)
cladding(80, 520, 1010, GROUND)
window_wall(110, 535, 420, GROUND - 6, 3, 0.95)
window_wall(560, 535, 980, GROUND - 6, 3, 1.0)
sconce(490, 590)
slab(40, 1040, 486, 520, 18)

# stair tower and rear upper box
cladding(1070, 190, 1290, 330)
window_wall(1120, 225, 1250, 262, 2, 0.8)
cladding(1880, 230, 2110, 330)

# upper floor
cladding(1040, 330, 1260, 470)
window_wall(1290, 330, 1610, 470, 3, 1.05)
cladding(1610, 330, 1680, 470)
window_wall(1680, 330, 2120, 470, 4, 1.0)
cladding(2120, 330, 2230, 470)
window_wall(2150, 350, 2215, 440, 1, 0.9)
sconce(1220, 380, 60)
sconce(1645, 380, 60)

# roof slab with soffit, glass balustrade
slab(1000, 2280, 262, 300, 34)
d.rectangle([1500, 300, 1512, 470], fill=(40, 42, 46))    # slim column
bal = np.zeros((70, 820, 3), np.float32) + col("#cfe3ea")
paste(img, bal, 1270, 405, alpha=0.22)
d.rectangle([1270, 403, 2090, 407], fill=(230, 236, 240))
for k in range(9):
    px = 1270 + 820 * k / 8
    d.line([(px, 405), (px, 475)], fill=(200, 210, 216), width=2)

# floor slab between storeys
slab(960, 2290, 470, 508, 30)

# ground floor
cladding(1000, 538, 2260, GROUND)
window_wall(1040, 548, 1420, GROUND - 4, 4, 1.05)
window_wall(1520, 548, 1980, GROUND - 4, 5, 1.1)
window_wall(2070, 548, 2240, GROUND - 4, 2, 0.95)
sconce(1470, 590)
sconce(2025, 590)
# pergola on the right lawn
d.rectangle([2240, 560, 2400, 572], fill=(45, 47, 52))
for px in (2250, 2390):
    d.rectangle([px, 572, px + 8, 660], fill=(45, 47, 52))

# ---------------- terrace, planters, lawn ----------------
ter = vgrad(W, H - GROUND, [(0, "#d2c9bb"), (1, "#bdb2a2")])
ter *= (0.92 + 0.16 * noise(H - GROUND, W, 2))[..., None]
paste(img, ter, 0, GROUND)
for x0_, x1_ in [(110, 980), (1040, 2240)]:   # warm light spilling out of the glass onto the terrace
    ds.polygon([(x0_, GROUND), (x1_, GROUND), (x1_ + 60, GROUND + 70), (x0_ - 60, GROUND + 70)], fill=(70, 46, 18))
lawn = vgrad(420, 60, [(0, "#5f8a3a"), (1, "#77a246")])
paste(img, lawn * (0.9 + 0.2 * noise(60, 420, 3))[..., None], 1980, GROUND - 2, poly=[(2010, GROUND - 2), (2400, GROUND - 2), (2400, GROUND + 58), (1980, GROUND + 58)])
# dark planter box with shrubs
d.rectangle([980, GROUND - 6, 1700, GROUND + 40], fill=(48, 50, 54))
for k in range(26):
    px = 990 + k * 27 + rng.uniform(-5, 5)
    for j in range(30):
        r = rng.uniform(2.5, 6)
        cy = GROUND - 8 - abs(rng.normal(0, 14))
        cx = px + rng.normal(0, 9)
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=tuple(int(v) for v in col("#3d6430") * rng.uniform(0.55, 1.15)))
for px in range(1000, 1700, 120):
    dl.ellipse([px - 4, GROUND + 14, px + 4, GROUND + 20], fill=(255, 210, 150))
# steps on the left
for k in range(3):
    yy = GROUND + 18 + k * 16
    d.rectangle([0, yy, 620 - k * 40, yy + 4], fill=(178, 170, 158))

# umbrellas
def umbrella(cx, top, r, base):
    d.line([(cx, top), (cx, base)], fill=(200, 200, 198), width=6)
    canopy = [(cx - r, top + 46), (cx, top), (cx + r, top + 46), (cx + r * 0.6, top + 52), (cx, top + 40), (cx - r * 0.6, top + 52)]
    d.polygon(canopy, fill=(244, 244, 242))
    d.polygon([(cx - r, top + 46), (cx - r * 0.6, top + 52), (cx, top + 40), (cx + r * 0.6, top + 52), (cx + r, top + 46), (cx, top + 30)], fill=(226, 214, 196))
    d.rectangle([cx - 22, base, cx + 22, base + 8], fill=(110, 60, 30))


umbrella(1220, 500, 190, 760)
umbrella(1480, 520, 160, 740)

# loungers and a sofa
def seat(x0, y0, w, h, back=True):
    sh = Image.new("L", (W, H), 0)
    ImageDraw.Draw(sh).ellipse([x0 - 10, y0 + h + 6, x0 + w + 30, y0 + h + 30], fill=110)
    img.paste((70, 62, 52), (0, 0), sh.filter(ImageFilter.GaussianBlur(8)))
    d.rectangle([x0, y0 + h * 0.45, x0 + w, y0 + h], fill=(90, 98, 86))      # frame
    d.rounded_rectangle([x0 + 4, y0 + h * 0.3, x0 + w - 4, y0 + h * 0.62], 8, fill=(246, 246, 244))
    if back:
        d.rounded_rectangle([x0 + 4, y0, x0 + w - 4, y0 + h * 0.4], 8, fill=(236, 236, 234))
    d.line([(x0 + 6, y0 + h), (x0 + 6, y0 + h + 20)], fill=(70, 76, 66), width=4)
    d.line([(x0 + w - 6, y0 + h), (x0 + w - 6, y0 + h + 20)], fill=(70, 76, 66), width=4)


seat(880, 690, 120, 70)
seat(1090, 680, 210, 66)
seat(1330, 670, 110, 62)

# ---------------- pool ----------------
PTOP = lambda xx: 800 - (xx / W) * 110       # far edge of the pool slopes up to the right
pool_poly = [(0, PTOP(0) + 60), (380, PTOP(380) + 60), (700, PTOP(700)), (W, PTOP(W)), (W, H), (0, H)]
pw_top = int(PTOP(W))
water = vgrad(W, H - pw_top, [(0, "#6fd6d6"), (0.4, "#33bccb"), (1, "#1793b3")])
water *= (0.94 + 0.12 * noise(H - pw_top, W, 30))[..., None]
# reflection of the villa above, flipped and rippled
src = np.asarray(img, dtype=np.float32)
refl_h = H - pw_top
band = src[max(0, pw_top - refl_h):pw_top][::-1]
if band.shape[0] < refl_h:
    band = np.concatenate([band, np.repeat(band[-1:], refl_h - band.shape[0], 0)], 0)
rows = np.arange(refl_h)
shift = (np.sin(rows / 2.3) * 2.5 + np.sin(rows / 9.0) * 3.5).astype(int)
band = np.stack([np.roll(band[i], shift[i], axis=0) for i in range(refl_h)])
band = np.asarray(Image.fromarray(np.clip(band, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2)), dtype=np.float32)
fade = np.linspace(0.5, 0.08, refl_h)[:, None, None]
water = lerp(water, band * np.array([0.75, 1.0, 1.05]), fade)
# caustic sparkle lines
caus = noise(refl_h, W, 6, 1) * noise(refl_h, W, 23, 1)
cz = np.clip(caus - 0.5, 0, 1)
cz = np.asarray(Image.fromarray((cz * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2)), np.float32) / 255
water += (cz * 140 * np.linspace(0.3, 1, refl_h)[:, None])[..., None] * np.array([0.7, 1.0, 1.0])
paste(img, water, 0, pw_top, poly=pool_poly)
# coping
d.line([(0, PTOP(0) + 60), (380, PTOP(380) + 60), (700, PTOP(700)), (W, PTOP(W))], fill=(236, 232, 224), width=12)
# underwater lights and warm reflections
for px, py in [(420, 900), (860, 930), (1500, 860), (2100, 820)]:
    dl.ellipse([px - 12, py - 6, px + 12, py + 6], fill=(255, 250, 225))
    ds.ellipse([px - 90, py - 40, px + 90, py + 40], fill=(40, 80, 70))
for px in list(range(1060, 1420, 95)) + list(range(1540, 1980, 90)):
    for k in range(5):
        yy = pw_top + 30 + k * 26 + rng.uniform(-6, 6)
        dl.line([(px - 14, yy), (px + 14, yy)], fill=(160, 110, 50), width=3)

# ---------------- bloom and finish ----------------
L1 = light.filter(ImageFilter.GaussianBlur(3))
L2 = light.filter(ImageFilter.GaussianBlur(16))
L3 = light.filter(ImageFilter.GaussianBlur(55))
S1 = soft.filter(ImageFilter.GaussianBlur(14))
bloom = np.asarray(L1, np.float32) * 0.7 + np.asarray(L2, np.float32) * 1.0 + np.asarray(L3, np.float32) * 1.4 + np.asarray(S1, np.float32) * 1.0
arr = np.asarray(img, np.float32)
arr = 255 - (255 - arr) * (255 - np.clip(bloom, 0, 255)) / 255
# dusk tone: slightly darker, cooler shadows, warmer highlights
lum = arr.mean(-1, keepdims=True) / 255
arr = arr * (0.82 + 0.18 * lum) + np.array([6, 0, -4]) * lum
# vignette and grain
vy, vx = np.ogrid[0:H, 0:W]
vig = 1 - 0.28 * (((vx - W * 0.62) / (W * 0.75)) ** 2 + ((vy - H * 0.5) / (H * 0.9)) ** 2)
arr *= np.clip(vig, 0.6, 1)[..., None]
arr += rng.normal(0, 3.2, arr.shape)
out = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))
out = out.filter(ImageFilter.UnsharpMask(radius=1.2, percent=40, threshold=2))
os.makedirs(OUT, exist_ok=True)
out.save(os.path.join(OUT, "hero-villa.jpg"), quality=82, optimize=True, progressive=True)
out.resize((1400, int(H * 1400 / W)), Image.LANCZOS).save(os.path.join(OUT, "hero-villa-1400.jpg"), quality=80, optimize=True, progressive=True)
print("ok", os.path.getsize(os.path.join(OUT, "hero-villa.jpg")) // 1024, "KB")
