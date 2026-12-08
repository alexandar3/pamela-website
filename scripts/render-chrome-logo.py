"""Render the "PAMELA AI" liquid-chrome logo (inflated 3D chrome type).

    python scripts/render-chrome-logo.py

How it works (numpy + Pillow only, no 3D software):
  1. Each letter is drawn as geometric monoline strokes (line segments + arcs).
  2. Exact distance from every pixel to those strokes, merged with a smooth
     minimum so joints bulge slightly like poured metal.
  3. Distance -> round tube height map -> surface normals.
  4. Normals reflect a procedural cool studio environment (chrome), plus sharp
     specular highlights; then a contact shadow and an optional backdrop.

Outputs (public/brand/):
  pamela-ai-chrome-transparent.png          one line, transparent
  pamela-ai-chrome-stacked-transparent.png  PAMELA / AI, transparent
  pamela-ai-chrome-wide.png                 3840x2160 on a dark steel backdrop
  pamela-ai-chrome-square.png               4096x4096 on a dark steel backdrop
Web assets used by the site:
  public/brand/pamela-ai-logo.png           header / footer / OG wordmark (112 px tall)
  public/brand/pamela-p-monogram.png        512x512 chrome "P", transparent
  src/app/icon.png, src/app/apple-icon.png  favicon + home-screen icon

    python scripts/render-chrome-logo.py --web-only   # skip the 4K renders
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "brand"

SS = 2  # supersampling
CAP = 640  # cap height in final px
TUBE = 0.105  # tube radius, in cap heights
BLEND = 0.035  # smooth-union radius at joints, in cap heights
GAP = 0.36  # space between letters (centre-line to centre-line), cap heights
WORD_GAP = 0.85
LEADING = 1.55  # line pitch for the stacked version, cap heights

# ---------------------------------------------------------------- letterforms
# Coordinates in cap-height units, x right, y down, (0,0) = top-left of glyph.
# ("seg", x0, y0, x1, y1) or ("arc", cx, cy, r, a0, a1) with angles in degrees.
BOWL = 0.27
# Each glyph: (advance width, [path, ...]); a path is a list of strokes that
# join with a clean hard corner. Separate paths melt together with a fillet.
GLYPHS: dict[str, tuple[float, list[list[tuple]]]] = {
    "P": (
        0.62,
        [[
            ("seg", 0, 1, 0, 0),
            ("seg", 0, 0, 0.62 - BOWL, 0),
            ("arc", 0.62 - BOWL, BOWL, BOWL, -90, 90),
            ("seg", 0.62 - BOWL, 2 * BOWL, 0, 2 * BOWL),
        ]],
    ),
    "A": (
        0.78,
        [
            [("seg", 0, 1, 0.39, 0), ("seg", 0.39, 0, 0.78, 1)],
            [("seg", 0.39 * 0.36, 0.64, 0.78 - 0.39 * 0.36, 0.64)],
        ],
    ),
    "M": (
        0.86,
        [[
            ("seg", 0, 1, 0, 0),
            ("seg", 0, 0, 0.43, 0.72),
            ("seg", 0.43, 0.72, 0.86, 0),
            ("seg", 0.86, 0, 0.86, 1),
        ]],
    ),
    "E": (
        0.54,
        [
            [("seg", 0.54, 0, 0, 0), ("seg", 0, 0, 0, 1), ("seg", 0, 1, 0.54, 1)],
            [("seg", 0, 0.5, 0.47, 0.5)],
        ],
    ),
    "L": (0.5, [[("seg", 0, 0, 0, 1), ("seg", 0, 1, 0.5, 1)]]),
    "I": (0.0, [[("seg", 0, 0, 0, 1)]]),
}


def layout(lines: list[str], cap: float):
    """Place glyph strokes in pixel space; returns (paths, width, height)."""
    margin = cap * 0.55
    line_w = []
    for ln in lines:
        w = 0.0
        for i, ch in enumerate(ln):
            if ch == " ":
                w += WORD_GAP - GAP
                continue
            w += GLYPHS[ch][0] + (GAP if i < len(ln) - 1 else 0)
        line_w.append(w * cap)
    width = int(max(line_w) + 2 * margin)
    height = int(cap * (1 + LEADING * (len(lines) - 1)) + 2 * margin)
    paths = []
    for li, ln in enumerate(lines):
        x = (width - line_w[li]) / 2
        y = margin + li * LEADING * cap
        for ch in ln:
            if ch == " ":
                x += (WORD_GAP - GAP) * cap
                continue
            gw, glyph_paths = GLYPHS[ch]
            for path in glyph_paths:
                placed = []
                for p in path:
                    if p[0] == "seg":
                        _, x0, y0, x1, y1 = p
                        placed.append(("seg", x + x0 * cap, y + y0 * cap, x + x1 * cap, y + y1 * cap))
                    else:
                        _, cx, cy, r, a0, a1 = p
                        placed.append(("arc", x + cx * cap, y + cy * cap, r * cap, a0, a1))
                paths.append(placed)
            x += (gw + GAP) * cap
    return paths, width, height


# ------------------------------------------------------------ distance field
def dist_seg(X, Y, x0, y0, x1, y1):
    dx, dy = x1 - x0, y1 - y0
    t = np.clip(((X - x0) * dx + (Y - y0) * dy) / (dx * dx + dy * dy), 0, 1)
    return np.hypot(X - (x0 + t * dx), Y - (y0 + t * dy))


def dist_arc(X, Y, cx, cy, r, a0, a1):
    ang = np.degrees(np.arctan2(Y - cy, X - cx))
    mid, half = (a0 + a1) / 2, (a1 - a0) / 2
    rel = (ang - mid + 180) % 360 - 180
    on_arc = np.abs(np.hypot(X - cx, Y - cy) - r)
    e0 = np.hypot(X - (cx + r * np.cos(np.radians(a0))), Y - (cy + r * np.sin(np.radians(a0))))
    e1 = np.hypot(X - (cx + r * np.cos(np.radians(a1))), Y - (cy + r * np.sin(np.radians(a1))))
    return np.where(np.abs(rel) <= half, on_arc, np.minimum(e0, e1))


def distance_field(paths, w, h, blend):
    Y, X = np.mgrid[0:h, 0:w].astype(np.float32)
    acc = np.zeros((h, w), np.float64)
    for path in paths:
        d = None
        for p in path:  # hard min within a path: clean joints, no bumps
            dp = dist_seg(X, Y, *p[1:]) if p[0] == "seg" else dist_arc(X, Y, *p[1:])
            d = dp if d is None else np.minimum(d, dp)
        acc += np.exp(-np.minimum(d, blend * 40) / blend)  # smooth union across paths
    return (-blend * np.log(np.maximum(acc, 1e-300))).astype(np.float32)


# ------------------------------------------------------------------ shading
def smoothstep(e0, e1, x):
    t = np.clip((x - e0) / (e1 - e0), 0, 1)
    return t * t * (3 - 2 * t)


def environment(rx, ry, rz):
    """Cool studio env: bright softbox above, crisp dark horizon, blue floor."""
    el = -ry  # elevation of the reflected ray
    sky = 0.6 + 0.65 * smoothstep(-0.1, 0.85, el)
    horizon = 1.0 - 0.95 * np.exp(-((el + 0.3) ** 2) / 0.005)
    band2 = 1.0 - 0.5 * np.exp(-((el - 0.4) ** 2) / 0.003)
    floor = 0.08 + 0.5 * smoothstep(-0.45, -0.95, el)
    base = np.where(el > -0.3, sky * band2, floor) * horizon
    strips = 0.75 * np.exp(-((rx - 0.62) ** 2) / 0.004) + 0.45 * np.exp(-((rx + 0.6) ** 2) / 0.007)
    lum = np.clip(base + strips * (el > -0.35), 0, 1.9)
    return np.stack([lum * 0.82 + 0.01, lum * 0.91 + 0.03, lum * 1.0 + 0.1], -1)


def render(lines: list[str]) -> Image.Image:
    cap = CAP * SS
    paths, w, h = layout(lines, cap)
    R = TUBE * cap
    D = distance_field(paths, w, h, BLEND * cap)

    alpha = np.clip(R - D + 0.5 * SS, 0, SS) / SS
    hgt = np.sqrt(np.clip(R * R - D * D, 0, None))
    for _ in range(3 * SS):  # light smoothing of ridge lines (avoids dark dots)
        hgt = (hgt + np.roll(hgt, 1, 0) + np.roll(hgt, -1, 0) + np.roll(hgt, 1, 1) + np.roll(hgt, -1, 1)) / 5

    gy, gx = np.gradient(hgt)
    nx, ny, nz = -gx, -gy, np.ones_like(hgt)
    n = np.sqrt(nx**2 + ny**2 + nz**2)
    nx, ny, nz = nx / n, ny / n, nz / n

    rx, ry, rz = 2 * nz * nx, 2 * nz * ny, 2 * nz * nz - 1  # reflect (0,0,-1)
    col = environment(rx, ry, rz)
    for lx, ly, lz, power, k in [(-0.45, -0.75, 0.6, 500, 1.7), (0.6, -0.3, 0.75, 180, 0.8)]:
        L = np.array([lx, ly, lz]) / np.linalg.norm([lx, ly, lz])
        hv = L + np.array([0, 0, 1.0])
        hv /= np.linalg.norm(hv)
        spec = np.clip(nx * hv[0] + ny * hv[1] + nz * hv[2], 0, 1) ** power
        col += (k * spec)[..., None]
    col *= (0.3 + 0.7 * smoothstep(0.0, 0.5, nz))[..., None]  # dark rim at grazing angles
    col = np.clip(col, 0, 1) ** (1 / 1.1)

    rgba = np.dstack([col * 255, alpha * 255]).astype(np.uint8)
    img = Image.fromarray(rgba, "RGBA")
    img = img.resize((w // SS, h // SS), Image.LANCZOS)
    return img.crop(img.getbbox())


# ------------------------------------------------------------------ backdrop
def backdrop(w, h) -> Image.Image:
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    u, v = xx / w, yy / h
    t = np.clip(0.15 + 0.9 * u - 0.35 * v, 0, 1)
    dark = np.array([8, 10, 16], np.float32)
    steel = np.array([40, 86, 150], np.float32)
    light = np.array([150, 190, 235], np.float32)
    c = dark + (steel - dark) * smoothstep(0.25, 0.85, t)[..., None]
    sweep = np.exp(-((u - 0.86) ** 2) / 0.05 - ((v - 0.35) ** 2) / 0.4)
    c = c + (light - c) * (0.55 * sweep)[..., None]
    c *= (1 - 0.35 * (((u - 0.5) ** 2 + (v - 0.5) ** 2) * 2))[..., None]
    noise = np.random.default_rng(7).normal(0, 1.6, c.shape[:2])[..., None]
    return Image.fromarray(np.clip(c + noise, 0, 255).astype(np.uint8), "RGB")


def place(logo: Image.Image, w, h, width_frac) -> Image.Image:
    bg = backdrop(w, h).convert("RGBA")
    scale = (w * width_frac) / logo.width
    logo = logo.resize((int(logo.width * scale), int(logo.height * scale)), Image.LANCZOS)
    x, y = (w - logo.width) // 2, (h - logo.height) // 2
    sh = Image.new("RGBA", bg.size, (0, 0, 0, 0))
    a = logo.split()[3].point(lambda p: p * 0.6)
    sh.paste(Image.new("RGBA", logo.size, (0, 4, 12, 255)), (x + int(w * 0.004), y + int(h * 0.018)), a)
    bg = Image.alpha_composite(bg, sh.filter(ImageFilter.GaussianBlur(w * 0.007)))
    bg.alpha_composite(logo, (x, y))
    return bg.convert("RGB")


def framed(logo: Image.Image) -> Image.Image:
    pad = int(logo.height * 0.1)
    out = Image.new("RGBA", (logo.width + 2 * pad, logo.height + 2 * pad), (0, 0, 0, 0))
    out.alpha_composite(logo, (pad, pad))
    return out


def web_assets(one: Image.Image) -> None:
    APP = ROOT / "src" / "app"
    h = 112
    one.resize((round(one.width * h / one.height), h), Image.LANCZOS).save(
        OUT / "pamela-ai-logo.png", optimize=True
    )
    mono = render(["P"])
    side = 512
    inner = int(side * 0.78)
    s = inner / max(mono.size)
    mono = mono.resize((round(mono.width * s), round(mono.height * s)), Image.LANCZOS)
    sq = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    sq.alpha_composite(mono, ((side - mono.width) // 2, (side - mono.height) // 2))
    sq.save(OUT / "pamela-p-monogram.png", optimize=True)
    sq.resize((64, 64), Image.LANCZOS).save(APP / "icon.png", optimize=True)
    # Home-screen icons shouldn't be transparent: put it on the dark steel backdrop.
    apple = backdrop(side, side).convert("RGBA")
    apple.alpha_composite(sq)
    apple.convert("RGB").resize((180, 180), Image.LANCZOS).save(APP / "apple-icon.png", optimize=True)


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    if "--web-only" in sys.argv:
        big = Image.open(OUT / "pamela-ai-chrome-transparent.png")
        web_assets(big.crop(big.getbbox()))
        print("web assets done")
        sys.exit()
    one = render(["PAMELA AI"])
    framed(one).save(OUT / "pamela-ai-chrome-transparent.png", optimize=True)
    place(one, 3840, 2160, 0.74).save(OUT / "pamela-ai-chrome-wide.png", optimize=True)

    stacked = render(["PAMELA", "AI"])
    framed(stacked).save(OUT / "pamela-ai-chrome-stacked-transparent.png", optimize=True)
    place(stacked, 4096, 4096, 0.7).save(OUT / "pamela-ai-chrome-square.png", optimize=True)
    web_assets(one)
    print("done", one.size, stacked.size)
