"""Prepares raw phone photos of the offices for the site.

The phone shots come in 9:20 with a strong green/cyan cast from the wall paint
and the fluorescent light. Each one is grey-world balanced (damped, so the mint
walls keep their colour), lifted slightly in contrast and saturation, then
cropped to the 9:16 the office cards and the gallery expect.

Run: python3 tools/prepare-photos.py
"""
from PIL import Image, ImageEnhance, ImageStat

# source, output name, vertical anchor of the crop (0 = top, 1 = bottom)
JOBS = [
    ("IMG_20260917_134056.jpg", "tyrnavos-equipment.jpg", 0.46),
    ("IMG_20260917_134153.jpg", "tyrnavos-desk.jpg", 0.42),
    ("IMG_20260917_134222.jpg", "tyrnavos-waiting.jpg", 0.52),
    ("IMG_20260917_134253.jpg", "tyrnavos-lounge.jpg", 0.46),
]

SRC_DIR = "/Users/steliosrosmarakis/Downloads"
OUT_DIR = "public/photos"
TARGET = (901, 1600)
DAMP = 0.65  # 1.0 = full grey world, 0 = untouched


def balance(img):
    r, g, b = ImageStat.Stat(img).mean
    grey = (r + g + b) / 3
    lut = []
    for mean in (r, g, b):
        gain = 1 + DAMP * (grey / mean - 1)
        lut += [min(255, round(v * gain)) for v in range(256)]
    return img.point(lut)


for src, out, anchor in JOBS:
    img = Image.open(f"{SRC_DIR}/{src}").convert("RGB")
    w, h = img.size

    keep = round(w * TARGET[1] / TARGET[0])
    top = round((h - keep) * anchor)
    img = img.crop((0, top, w, top + keep)).resize(TARGET, Image.LANCZOS)

    img = balance(img)
    img = ImageEnhance.Contrast(img).enhance(1.10)
    img = ImageEnhance.Color(img).enhance(1.08)
    img = ImageEnhance.Brightness(img).enhance(1.02)

    img.save(f"{OUT_DIR}/{out}", quality=82, optimize=True, progressive=True)
    print(out, img.size)
