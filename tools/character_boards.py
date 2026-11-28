"""Turn character boards into game assets in assets/characters/<who>/.

    python tools/character_boards.py grid  <image> <who>    2x2 expression grid -> portrait-neutral/angry/happy/surprised (+ portrait = neutral)
    python tools/character_boards.py idle  <image> <who>    transparent strip of idle frames -> idle-1..N + stand (feet aligned)
    python tools/character_boards.py walk  <image> <who>    transparent strip of walk frames -> walk-1..N (feet on a shared baseline)
    python tools/character_boards.py pose  <image> <who> <name>   one transparent pose -> <name>.webp (e.g. seated)

Grid order: top-left neutral, top-right angry, bottom-left happy, bottom-right surprised.
Strips must have a transparent background with clear gaps between frames. Frames may sit in several rows;
they are read left to right, top to bottom.
Afterwards run tools/character_assets.py to refresh js/art/characters.js. Needs Pillow and numpy.
"""
import os
import sys

import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CHARS = os.path.join(ROOT, 'assets', 'characters')
MOODS = [('neutral', 0, 0), ('angry', 1, 0), ('happy', 0, 1), ('surprised', 1, 1)]


def save(im, who, name, q=88):
    os.makedirs(os.path.join(CHARS, who), exist_ok=True)
    im.save(os.path.join(CHARS, who, name + '.webp'), 'WEBP', quality=q, method=6)


def grid(path, who, keep_default=False):
    g = Image.open(path).convert('RGB')
    cw, ch = g.width // 2, g.height // 2
    for mood, cx, cy in MOODS:
        cell = g.crop((cx * cw + 3, cy * ch + 3, cx * cw + cw - 3, cy * ch + ch - 3))
        w = min(cell.width, round(cell.height * 5 / 6))
        x0 = (cell.width - w) // 2
        p = cell.crop((x0, 0, x0 + w, cell.height)).resize((500, 600), Image.LANCZOS)
        save(p, who, 'portrait-' + mood, q=86)
        if mood == 'neutral' and not keep_default:
            save(p, who, 'portrait', q=86)
    print(who, 'expressions: neutral angry happy surprised')


def runs_of(mask, gap=30):
    runs, st = [], None
    for i, v in enumerate(list(mask) + [False]):
        if v and st is None:
            st = i
        if not v and st is not None:
            if i - st > gap:
                runs.append((st, i))
            st = None
    return runs


def frames_of(path):
    im = Image.open(path).convert('RGBA')
    a = np.asarray(im)[..., 3] > 24
    boxes = []
    for y0, y1 in runs_of(a.any(1), gap=60):          # rows of frames
        for x0, x1 in runs_of(a[y0:y1].any(0)):      # frames within the row
            boxes.append((x0, y0, x1, y1))
    out = []
    for box in boxes:
        arr = np.asarray(im.crop(box)).copy()
        al = np.clip(arr[..., 3].astype(np.float32) * 255 / 254, 0, 255)
        al[al < 8] = 0
        arr[..., 3] = al.astype(np.uint8)
        arr[al == 0, :3] = 0
        f = Image.fromarray(arr, 'RGBA')
        out.append(f.crop(f.getbbox()))
    return out


def strip(path, who, kind):
    frames = frames_of(path)
    anchored = []
    for f in frames:
        A = np.asarray(f)[..., 3] > 128
        # idle: centre on the feet (they don't move); walk: centre on the whole body
        rows = A[int(f.height * 0.9):] if kind == 'idle' else A
        xs = np.where(rows.any(0))[0]
        anchored.append((f, (xs.min() + xs.max()) / 2))
    H = max(f.height for f, _ in anchored)
    left = max(fx for _, fx in anchored)
    right = max(f.width - fx for f, fx in anchored)
    W = int(left + right) + 2
    canvases = []
    for i, (f, fx) in enumerate(anchored, 1):
        c = Image.new('RGBA', (W, H), (0, 0, 0, 0))
        c.alpha_composite(f, (int(round(left - fx)), H - f.height))
        save(c, who, f'{kind}-{i}')
        canvases.append(c)
    # drop leftover frames from a longer earlier strip
    i = len(canvases) + 1
    while os.path.exists(os.path.join(CHARS, who, f'{kind}-{i}.webp')):
        os.remove(os.path.join(CHARS, who, f'{kind}-{i}.webp'))
        i += 1
    if kind == 'idle':
        save(canvases[0], who, 'stand')
    print(who, kind, len(canvases), 'frames', f'{W}x{H}')


if __name__ == '__main__':
    if len(sys.argv) < 4 or sys.argv[1] not in ('grid', 'idle', 'walk', 'pose'):
        sys.exit(__doc__)
    cmd, path, who = sys.argv[1:4]
    if cmd == 'pose':
        whole = Image.open(path).convert('RGBA')
        arr = np.asarray(whole).copy()
        al = np.clip(arr[..., 3].astype(np.float32) * 255 / 254, 0, 255)
        al[al < 8] = 0
        arr[..., 3] = al.astype(np.uint8)
        whole = Image.fromarray(arr, 'RGBA')
        save(whole.crop(whole.getbbox()), who, sys.argv[4])
        print(who, 'pose', sys.argv[4])
    elif cmd == 'grid':
        grid(path, who, keep_default=(who == 'sunny'))   # Sunny's default stays the phone shot
    else:
        strip(path, who, cmd)
