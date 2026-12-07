"""Build the playable web version of the game: only the files a player needs, in one folder.

    python tools/build_web.py            -> dist/
    python tools/build_web.py _site      -> _site/ (what the GitHub Pages workflow publishes)

Copies index.html, css/, js/ and assets/. Leaves out everything for making the game (Blender scenes,
scripts, voice takes, tools). Standard library only, so it runs on GitHub's servers with no installs.
"""
import os
import shutil
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KEEP = ['index.html', 'css', 'js', 'assets']
# file types the game actually loads; anything else under assets/ is a working file and stays out
GAME_TYPES = {'.html', '.css', '.js', '.webp', '.ogg', '.svg', '.png', '.jpg'}


def main():
    out = os.path.abspath(os.path.join(ROOT, sys.argv[1] if len(sys.argv) > 1 else 'dist'))
    if os.path.commonpath([out, ROOT]) != ROOT or out == ROOT:
        raise SystemExit(f'Refusing to build outside the game folder: {out}')
    if os.path.exists(out):
        shutil.rmtree(out)
    count = size = 0
    for item in KEEP:
        src = os.path.join(ROOT, item)
        if os.path.isfile(src):
            os.makedirs(out, exist_ok=True)
            shutil.copy2(src, out)
            count += 1
            size += os.path.getsize(src)
            continue
        for dirpath, dirnames, filenames in os.walk(src):
            dirnames[:] = [d for d in dirnames if d != '__pycache__']
            for name in filenames:
                if os.path.splitext(name)[1].lower() not in GAME_TYPES:
                    continue
                s = os.path.join(dirpath, name)
                d = os.path.join(out, os.path.relpath(s, ROOT))
                os.makedirs(os.path.dirname(d), exist_ok=True)
                shutil.copy2(s, d)
                count += 1
                size += os.path.getsize(s)
    # GitHub Pages: serve the files as they are, without Jekyll processing
    open(os.path.join(out, '.nojekyll'), 'w').close()
    print(f'Built {count} files, {size / 1048576:.0f} MB, in {os.path.relpath(out, ROOT)}/')


if __name__ == '__main__':
    main()
