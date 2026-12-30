"""Builds the refined LORD Real Estate logo set (SVG + PNG).

Run: python3 src/logo.py
Needs: fonttools, cairosvg (pip install fonttools cairosvg)
Text is converted to outlines, so the SVGs need no fonts installed.
"""
import os, shutil, io
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
import cairosvg

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "site", "assets", "brand")
ORIG_SRC = "/mnt/user-data/uploads/1f3fb6b8-Lord_Real_Estate.jpeg"
FONT_DIR = "/mnt/project-files/christmas-poster/src/fonts"

NAVY = "#0A2A5E"
RED = "#D3121D"
WHITE = "#FFFFFF"

# ---------- mark (roof over LORD), drawn in a 100 x 32 box ----------
MW, MH = 100, 32
def mark_paths(navy, red):
    """Refined from the original LORD logo: two red slanted bars beside a navy roof,
    with a four-pane window under the apex. Ends are cut flat for a crisper look."""
    def poly(pts):
        return "M" + " L".join(f"{x:.2f},{y:.2f}" for x, y in pts) + " Z"
    bars = [
        [(4, 31), (11, 31), (34.8, 4), (27.8, 4)],
        [(23, 31), (30, 31), (53.8, 4), (46.8, 4)],
    ]
    roof = [(42, 31), (68.5, 1), (95, 31), (88, 31), (68.5, 8.92), (49, 31)]
    s = "".join(f'<path fill="{red}" d="{poly(b)}"/>' for b in bars)
    s += f'<path fill="{navy}" d="{poly(roof)}"/>'
    for x, y in [(63, 21.5), (67.9, 21.5), (63, 26.4), (67.9, 26.4)]:
        s += f'<rect fill="{navy}" x="{x}" y="{y}" width="4.3" height="4.3" rx="0.5"/>'
    return s

# ---------- text to outlines ----------
def load(path, wght):
    f = TTFont(path)
    if "fvar" in f:
        f = instancer.instantiateVariableFont(f, {"wght": wght})
    return f

def text_path(font, text, size, tracking=0.0):
    """Return (svg path d, width, cap height) for text at baseline y=0."""
    gs = font.getGlyphSet()
    cmap = font.getBestCmap()
    upm = font["head"].unitsPerEm
    sc = size / upm
    x = 0.0
    pen = SVGPathPen(gs)
    for i, ch in enumerate(text):
        g = cmap.get(ord(ch))
        if g is None:
            continue
        tp = TransformPen(pen, (sc, 0, 0, -sc, x, 0))
        gs[g].draw(tp)
        x += gs[g].width * sc
        if i < len(text) - 1:
            x += tracking * size
    cap = font["OS/2"].sCapHeight * sc if getattr(font["OS/2"], "sCapHeight", 0) else 0.7 * size
    return pen.getCommands(), x, cap

cinzel = load(os.path.join(FONT_DIR, "Cinzel[wght].ttf"), 700)
inter = TTFont("/usr/share/fonts/opentype/inter/Inter-SemiBold.otf")

def wordmark(word_color, sub_color, rule_color, width):
    """LORD over a hair-ruled REAL ESTATE, centred in `width`. Returns svg, height."""
    d1, w1, c1 = text_path(cinzel, "LORD", 60, 0.06)
    d2, w2, c2 = text_path(inter, "REAL ESTATE", 12.5, 0.42)
    s = 1.0
    if w1 > width:
        s = width / w1
    out = []
    y1 = c1 * s
    out.append(f'<g transform="translate({(width - w1 * s) / 2:.2f},{y1:.2f}) scale({s:.4f})"><path fill="{word_color}" d="{d1}"/></g>')
    gap = 14
    y2 = y1 + gap + c2
    x2 = (width - w2) / 2
    out.append(f'<g transform="translate({x2:.2f},{y2:.2f})"><path fill="{sub_color}" d="{d2}"/></g>')
    ry = y2 - c2 / 2
    rl = 22
    out.append(f'<rect fill="{rule_color}" x="{x2 - 10 - rl:.2f}" y="{ry - 0.6:.2f}" width="{rl}" height="1.2"/>')
    out.append(f'<rect fill="{rule_color}" x="{x2 + w2 + 10:.2f}" y="{ry - 0.6:.2f}" width="{rl}" height="1.2"/>')
    return "".join(out), y2 + 4, w1 * s

def svg(w, h, body, bg=None, title="LORD Real Estate"):
    b = f'<rect width="{w}" height="{h}" fill="{bg}"/>' if bg else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h:.0f}" width="{w:.0f}" height="{h:.0f}" role="img" aria-label="{title}">'
            f'<title>{title}</title>{b}{body}</svg>')

def stacked(navy, red, sub, bg=None):
    W = 260
    pad = 20
    mark_w = 120
    ms = mark_w / MW
    body = f'<g transform="translate({(W - mark_w) / 2 + 1:.2f},{pad}) scale({ms})">{mark_paths(navy, red)}</g>'
    wm, wh, _ = wordmark(navy, sub, red, W - 2 * pad)
    top = pad + MH * ms + 14
    body += f'<g transform="translate({pad},{top:.2f})">{wm}</g>'
    return svg(W, top + wh + pad, body, bg)

def horizontal(navy, red, sub, bg=None):
    mark_h = 46
    ms = mark_h / MH
    mw = MW * ms
    WW = 190
    wm, wh, ww = wordmark(navy, sub, red, WW)
    s = 58 / wh
    body = f'<g transform="translate(8,{(70 - mark_h) / 2 - 3:.2f}) scale({ms:.4f})">{mark_paths(navy, red)}</g>'
    body += f'<g transform="translate({mw + 22:.2f},6) scale({s:.4f})">{wm}</g>'
    return svg(mw + 22 + WW * s + 10, 70, body, bg)

def icon(navy, red, bg):
    body = f'<rect width="64" height="64" rx="14" fill="{bg}"/><g transform="translate(5.5,17) scale(0.53)">{mark_paths(navy, red)}</g>'
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">{body}</svg>'

def write(name, content):
    p = os.path.join(OUT, name)
    with open(p, "w") as f:
        f.write(content)
    return p

def png(svg_path, width, name):
    cairosvg.svg2png(url=svg_path, write_to=os.path.join(OUT, name), output_width=width)

os.makedirs(os.path.join(OUT, "original"), exist_ok=True)
if os.path.exists(ORIG_SRC):
    shutil.copy(ORIG_SRC, os.path.join(OUT, "original", "lord-real-estate-original-logo.jpeg"))

files = {
    "lord-logo-stacked.svg": stacked(NAVY, RED, NAVY),
    "lord-logo-stacked-white.svg": stacked(WHITE, RED, "#C9D3E6"),
    "lord-logo-horizontal.svg": horizontal(NAVY, RED, NAVY),
    "lord-logo-horizontal-white.svg": horizontal(WHITE, RED, "#C9D3E6"),
    "lord-mark.svg": svg(MW, MH, mark_paths(NAVY, RED)),
    "lord-mark-white.svg": svg(MW, MH, mark_paths(WHITE, RED)),
    "favicon.svg": icon(WHITE, RED, NAVY),
}
for n, c in files.items():
    write(n, c)

png(os.path.join(OUT, "lord-logo-stacked.svg"), 2000, "lord-logo-stacked.png")
png(os.path.join(OUT, "lord-logo-stacked-white.svg"), 2000, "lord-logo-stacked-white.png")
png(os.path.join(OUT, "lord-logo-horizontal.svg"), 2400, "lord-logo-horizontal.png")
png(os.path.join(OUT, "lord-logo-horizontal-white.svg"), 2400, "lord-logo-horizontal-white.png")
png(os.path.join(OUT, "favicon.svg"), 512, "favicon-512.png")
png(os.path.join(OUT, "favicon.svg"), 180, "apple-touch-icon.png")
png(os.path.join(OUT, "favicon.svg"), 32, "favicon-32.png")

# Presentation sheets: on white and on navy
st = open(os.path.join(OUT, "lord-logo-stacked.svg")).read()
stw = open(os.path.join(OUT, "lord-logo-stacked-white.svg")).read()
for nm, inner, bg in [("lord-logo-on-white.png", st, "#FFFFFF"), ("lord-logo-on-navy.png", stw, NAVY)]:
    inner_body = inner.split(">", 1)[1].rsplit("</svg>", 1)[0]
    vb = inner.split('viewBox="')[1].split('"')[0].split()
    w, h = float(vb[2]), float(vb[3])
    sheet = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600"><rect width="600" height="600" fill="{bg}"/>'
             f'<g transform="translate({300 - w * 0.75:.1f},{300 - h * 0.75:.1f}) scale(1.5)">{inner_body}</g></svg>')
    cairosvg.svg2png(bytestring=sheet.encode(), write_to=os.path.join(OUT, nm), output_width=1500)

print("ok", sorted(os.listdir(OUT)))
