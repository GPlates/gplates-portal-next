"""Render the GPlates Portal landing-page hero image.

Orthographic globe centred on Australia / the Indian Ocean, textured with
NOAA ETOPO1 relief, lit from the upper left, with Bird (2002) PB2002 plate
boundaries drawn as glowing lines (subduction zones orange, others teal).

Inputs (both freely available):
  ETOPO_JPG   etopo1.jpg from the `basemap-data` package on PyPI
              (pip download basemap-data --no-deps; it is in mpl_toolkits/basemap_data/)
  PB2002_JSON GeoJSON/PB2002_boundaries.json from https://github.com/fraxen/tectonicplates
              (Bird, 2002, Open Data Commons Attribution licence)

usage: python3 scripts/render_hero_image.py ETOPO_JPG PB2002_JSON public/img/landing/hero-earth
Writes OUT_PREFIX.jpg, OUT_PREFIX.webp and OUT_PREFIX-1280.webp. Needs numpy and Pillow.
"""
import json
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

etopo_path, pb_path, out_prefix = sys.argv[1:4]

W, H = 2560, 1440
LON0, LAT0 = np.radians(112.0), np.radians(-18.0)  # view centre
R = int(H * 0.60)
CX, CY = int(W * 0.66), int(H * 0.60)
SUN = np.array([-0.55, 0.55, 0.63])  # light direction in view space (x right, y up, z to viewer)
SUN /= np.linalg.norm(SUN)

rng = np.random.default_rng(7)

# ---------- background: deep navy radial gradient + faint stars ----------
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
d = np.hypot((xx - CX) / W, (yy - CY) / H)
bg = np.zeros((H, W, 3), np.float32)
top = np.array([4, 10, 24], np.float32)
mid = np.array([10, 28, 58], np.float32)
t = np.clip(1 - d * 1.6, 0, 1)[..., None]
bg[:] = top + (mid - top) * t
stars = rng.random((H, W)) > 0.9993
bg[stars] += (rng.random(stars.sum())[:, None] * 140 + 40)

# ---------- globe ----------
nx = (xx - CX) / R
ny = -(yy - CY) / R
rho2 = nx * nx + ny * ny
inside = rho2 <= 1.0
nz = np.sqrt(np.clip(1 - rho2, 0, 1))

# inverse orthographic
sinlat0, coslat0 = np.sin(LAT0), np.cos(LAT0)
lat = np.arcsin(np.clip(nz * sinlat0 + ny * coslat0, -1, 1))
lon = LON0 + np.arctan2(nx, nz * coslat0 - ny * sinlat0)
lon = (lon + np.pi) % (2 * np.pi) - np.pi

tex = np.asarray(Image.open(etopo_path).convert('RGB'), np.float32)
th, tw, _ = tex.shape
u = ((lon + np.pi) / (2 * np.pi) * (tw - 1)).astype(np.int32)
v = ((np.pi / 2 - lat) / np.pi * (th - 1)).astype(np.int32)
col = tex[v.clip(0, th - 1), u.clip(0, tw - 1)]

# cool, slightly desaturated grading so the white hero text stays readable
grey = col.mean(axis=2, keepdims=True)
col = grey + (col - grey) * 0.82
col = col * np.array([0.86, 0.95, 1.08])

# lighting
lam = np.clip(nx * SUN[0] + ny * SUN[1] + nz * SUN[2], -1, 1)
day = np.clip((lam + 0.05) / 1.05, 0, 1) ** 1.1
shade = 0.10 + 0.95 * day
spec = np.clip(lam, 0, 1) ** 40 * 0.25
limb = nz ** 0.35  # darken toward the edge
lit = col * (shade * limb)[..., None] + spec[..., None] * 255

img = bg.copy()
img[inside] = lit[inside]

# atmosphere halo
rr = np.sqrt(rho2)
halo = np.clip(1 - (rr - 1) / 0.07, 0, 1) * (rr > 1)
rim = np.clip((rr - 0.88) / 0.12, 0, 1) * inside
glow_side = np.clip(0.35 + 0.65 * ((nx * SUN[0] + ny * SUN[1]) / np.maximum(rr, 1e-6) * 0.5 + 0.5), 0, 1)
atm = np.array([90, 170, 255], np.float32)
img += atm * ((halo ** 2.2) * 0.9 + rim ** 3 * 0.45)[..., None] * glow_side[..., None]

# ---------- plate boundaries ----------
TYPE_COL = {
    'SUBDUCTION': (255, 120, 40),  # subduction zones: warm orange
}
OTHER_COL = (40, 210, 200)  # ridges, transforms and other boundaries: teal


def project(lon_d, lat_d):
    lo = np.radians(lon_d) - LON0
    la = np.radians(lat_d)
    x = np.cos(la) * np.sin(lo)
    y = coslat0 * np.sin(la) - sinlat0 * np.cos(la) * np.cos(lo)
    z = sinlat0 * np.sin(la) + coslat0 * np.cos(la) * np.cos(lo)
    return CX + x * R, CY - y * R, z


lines = Image.new('RGB', (W, H))
draw = ImageDraw.Draw(lines)
for feat in json.load(open(pb_path))['features']:
    kind = (feat['properties'].get('Type') or '').upper()
    rgb = TYPE_COL.get(kind, OTHER_COL)
    geom = feat['geometry']
    parts = geom['coordinates'] if geom['type'] == 'MultiLineString' else [geom['coordinates']]
    for part in parts:
        a = np.array(part, float)
        if len(a) < 2:
            continue
        px, py, pz = project(a[:, 0], a[:, 1])
        seg = []
        for x, y, z in zip(px, py, pz):
            if z > 0.02:
                seg.append((x, y))
            else:
                if len(seg) > 1:
                    draw.line(seg, fill=rgb, width=3)
                seg = []
        if len(seg) > 1:
            draw.line(seg, fill=rgb, width=3)

lines_np = np.asarray(lines, np.float32)
wide = np.asarray(lines.filter(ImageFilter.GaussianBlur(9)), np.float32)
mid_glow = np.asarray(lines.filter(ImageFilter.GaussianBlur(3)), np.float32)
fade = np.where(inside, np.clip(nz * 1.6, 0, 1) * (0.35 + 0.65 * day), 0)[..., None]
img = img * (1 - np.clip(mid_glow.max(axis=2, keepdims=True) / 255 * 0.5, 0, 0.5) * fade) + (lines_np * 0.45 + mid_glow * 0.55 + wide * 0.9) * fade

img = np.clip(img, 0, 255).astype(np.uint8)
out = Image.fromarray(img)
out.save(f'{out_prefix}.jpg', quality=84, optimize=True, progressive=True)
out.save(f'{out_prefix}.webp', quality=80, method=6)
small = out.resize((1280, 720), Image.LANCZOS)
small.save(f'{out_prefix}-1280.webp', quality=78, method=6)
print('done')
