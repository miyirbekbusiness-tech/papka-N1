# Procedural WWII-style gritty B/W background (smoke, ruins, searchlights, barbed wire, grain, scratches, vignette).
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy.ndimage import gaussian_filter, zoom
W, H = 1920, 1080
rng = np.random.default_rng(11)

def fbm(oct=6, base=4, seed=0):
    r = np.random.default_rng(seed); out = np.zeros((H, W)); amp = 1.0; tot = 0
    for o in range(oct):
        n = r.random((base * 2 ** o, int(base * 2 ** o * W / H)))
        z = zoom(n, (H / n.shape[0], W / n.shape[1]), order=3)[:H, :W]
        out += z * amp; tot += amp; amp *= 0.55
    out /= tot; return (out - out.min()) / (out.max() - out.min())

yy = np.linspace(0, 1, H)[:, None]; xx = np.linspace(0, 1, W)[None, :]
# sky: dark top, bright smoky horizon glow behind the ruins
glow = np.exp(-(((xx - 0.5) / 0.6) ** 2 + ((yy - 0.80) / 0.30) ** 2))
sky = 0.16 + 0.95 * glow
smoke = fbm(6, 3, 1); smoke2 = fbm(5, 5, 2)
img = sky * (0.60 + 0.80 * smoke) + 0.25 * smoke2 * glow
img = np.clip(img, 0, 1)

# searchlight beams
beam = Image.new('L', (W, H), 0); d = ImageDraw.Draw(beam)
for (bx, ang, wid) in [(520, -18, 150), (1420, 14, 190)]:
    a = np.deg2rad(ang - 90)
    L = 1700
    x1, y1 = bx + L * np.cos(a - 0.05), 1000 + L * np.sin(a - 0.05)
    x2, y2 = bx + L * np.cos(a + 0.05), 1000 + L * np.sin(a + 0.05)
    d.polygon([(bx - wid / 8, 1000), (bx + wid / 8, 1000), (x2, y2), (x1, y1)], fill=255)
beam = np.asarray(beam.filter(ImageFilter.GaussianBlur(38)), dtype=float) / 255
img = np.clip(img + 0.42 * beam * (0.5 + 0.8 * smoke), 0, 1)

# ruined skyline silhouettes (3 layers, farther = lighter)
def skyline(base, hmax, jag, seed, shade):
    r = np.random.default_rng(seed); pts = [(0, H)]; x = 0
    while x < W + 80:
        w = r.integers(60, 190); h = base - r.random() * hmax
        pts += [(x, h + r.integers(-jag, jag)), (x + w * 0.4, h + r.integers(-jag * 2, jag)), (x + w, h + r.integers(-jag, jag * 2))]
        x += w
    pts += [(W + 80, H)]
    im = Image.new('L', (W, H), 0); ImageDraw.Draw(im).polygon(pts, fill=255)
    return np.asarray(im.filter(ImageFilter.GaussianBlur(1.2)), dtype=float) / 255 * shade
for base, hm, jag, sd, sh in [(800, 300, 16, 5, 0.50), (870, 280, 22, 6, 0.75), (960, 230, 28, 7, 1.0)]:
    m = skyline(base, hm, jag, sd, sh)
    img = img * (1 - m) + (0.10 - 0.07 * (sh - 0.55)) * m
# haze between layers
img = np.clip(img + 0.12 * smoke2 * (yy > 0.65), 0, 1)
# foreground rubble
rub = Image.new('L', (W, H), 0); dr = ImageDraw.Draw(rub)
for i in range(70):
    x = rng.integers(-50, W); y = rng.integers(960, 1080); s = rng.integers(25, 90)
    dr.polygon([(x, y), (x + s, y - s * 0.5), (x + s * 1.6, y + s * 0.2), (x + s * 0.5, y + s * 0.6)], fill=255)
dr.rectangle([0, 1030, W, H], fill=255)
rub = np.asarray(rub.filter(ImageFilter.GaussianBlur(1.0)), dtype=float) / 255
img = img * (1 - rub) + 0.02 * rub
# barbed wire
wire = Image.new('L', (W, H), 0); dw = ImageDraw.Draw(wire)
for k, (y0, amp) in enumerate([(900, 30), (950, 24)]):
    pts = [(x, y0 + amp * np.sin(x / 140 + k * 2) + 8 * np.sin(x / 31)) for x in range(-20, W + 40, 8)]
    dw.line(pts, fill=255, width=3)
    for x, y in pts[::6]:
        dw.line([(x - 9, y - 7), (x + 9, y + 7)], fill=255, width=2); dw.line([(x - 9, y + 7), (x + 9, y - 7)], fill=255, width=2)
wire = np.asarray(wire.filter(ImageFilter.GaussianBlur(0.8)), dtype=float) / 255
img = img * (1 - wire) + 0.03 * wire
# dust / embers specks
specks = (rng.random((H, W)) > 0.99985).astype(float)
specks = gaussian_filter(specks, 1.2) * 14
img = np.clip(img + specks * (yy < 0.9), 0, 1)
# film: contrast curve, grain, scratches, vignette
img = np.clip((img - 0.5) * 1.25 + 0.5, 0, 1) ** 1.05
grain = gaussian_filter(rng.standard_normal((H, W)), 0.7) * 0.085
img = np.clip(img + grain, 0, 1)
for _ in range(26):
    x = rng.integers(0, W); l = rng.integers(180, 900); y0 = rng.integers(0, H - l)
    img[y0:y0 + l, x:x + 1] = np.clip(img[y0:y0 + l, x:x + 1] + rng.uniform(0.18, 0.4), 0, 1)
vig = 1 - 0.78 * (((xx - 0.5) / 0.75) ** 2 + ((yy - 0.5) / 0.70) ** 2)
img = np.clip(img * np.clip(vig, 0.15, 1), 0, 1)
# very slight warm-cold split tone so it reads as old photo, still near-mono
rgb = np.stack([img * 1.02, img * 1.0, img * 0.95], -1)
Image.fromarray((np.clip(rgb, 0, 1) * 255).astype('uint8')).save('/home/user/papka-N1/video/public/war_bg.png')
print('ok')
