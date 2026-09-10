"""Flood-fills the logo's white background to transparency and trims it.

Flood fill from the edges (not a global white key) so the white gaps inside the
apple-heart and the kidney stay opaque where the original artwork intends them.
Run: python3 tools/prepare-logo.py <source.png>
"""
import sys
from collections import deque
from PIL import Image

src = sys.argv[1]
out = "public/logo.png"

im = Image.open(src).convert("RGBA")
w, h = im.size
px = im.load()
def is_bg(p):
    """Near-white: the JPEG-ish source has a halo, so key a band, not pure white.

    The artwork's own colours are far from this band (gold has blue=6, the
    vessels sit around 140 grey), so nothing real gets eaten.
    """
    r, g, b, _ = p
    return min(r, g, b) > 196 and max(r, g, b) - min(r, g, b) < 40

seen = [[False] * w for _ in range(h)]
q = deque()
for x in range(w):
    for y in (0, h - 1):
        if not seen[y][x] and is_bg(px[x, y]):
            seen[y][x] = True
            q.append((x, y))
for y in range(h):
    for x in (0, w - 1):
        if not seen[y][x] and is_bg(px[x, y]):
            seen[y][x] = True
            q.append((x, y))

while q:
    x, y = q.popleft()
    px[x, y] = (255, 255, 255, 0)
    for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        nx, ny = x + dx, y + dy
        if 0 <= nx < w and 0 <= ny < h and not seen[ny][nx] and is_bg(px[nx, ny]):
            seen[ny][nx] = True
            q.append((nx, ny))

# Feather what survived: pixels still very light next to a transparent
# neighbour become partly transparent, which kills the residual white rim.
for y in range(h):
    for x in range(w):
        r, g, b, a = px[x, y]
        if a == 0 or min(r, g, b) < 150:
            continue
        if any(
            0 <= x + dx < w and 0 <= y + dy < h and px[x + dx, y + dy][3] == 0
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))
        ):
            px[x, y] = (r, g, b, max(0, 255 - int((min(r, g, b) - 150) * 2.4)))

im = im.crop(im.getbbox())
im.thumbnail((1200, 1200), Image.LANCZOS)
im.save(out)
print("wrote", out, im.size)
