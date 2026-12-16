#!/usr/bin/env python3
"""Save an accepted Gemini image for one move and set its imageSrc.

usage: save.py <move-id> <path-to-downloaded-image>

- copies the download to ~/Desktop/judo throws/gemini-raw/<id>_<name> (raw kept)
- writes public/moves/<id>.png (1600x900, 128 colours)
- sets imageSrc for that move in data/moves.ts or data/moves-research.ts,
  in the working tree AND in the git index (index = HEAD + only this line),
  so other people's uncommitted edits in those files are never staged.
"""
import os, re, shutil, subprocess, sys
from PIL import Image

mid, src = sys.argv[1], sys.argv[2]
root = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
os.chdir(root)
raw = os.path.expanduser('~/Desktop/judo throws/gemini-raw')
os.makedirs(raw, exist_ok=True)
shutil.copy2(src, os.path.join(raw, f'{mid}_{os.path.basename(src)}'))
im = Image.open(src).convert('RGB').resize((1600, 900), Image.LANCZOS)
im.quantize(colors=128, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).save(f'public/moves/{mid}.png', optimize=True)

def set_src(text):
    m = re.search(r'\n(\s*)id: "%s",' % re.escape(mid), text)
    if not m: return None
    start = m.end()
    nxt = re.search(r'\n\s*id: "', text[start:])
    end = start + (nxt.start() if nxt else len(text) - start)
    block = text[start:end]
    line = f'{m.group(1)}imageSrc: "/moves/{mid}.png",'
    if re.search(r'\n\s*imageSrc: "[^"]*",', block):
        block = re.sub(r'\n\s*imageSrc: "[^"]*",', '\n' + line, block, count=1)
    else:
        block = re.sub(r'(\n\s*name: "[^"]*",)', r'\1' + '\n' + line, block, count=1)
    return text[:start] + block + text[end:]

for f in ('data/moves.ts', 'data/moves-research.ts'):
    if not os.path.exists(f): continue
    cur = open(f).read()
    new = set_src(cur)
    if new is None: continue
    open(f, 'w').write(new)
    tracked = subprocess.run(['git', 'ls-files', '--error-unmatch', f], capture_output=True).returncode == 0
    if tracked:
        base = subprocess.run(['git', 'show', f':{f}'], capture_output=True, text=True, check=True).stdout
        staged = set_src(base)
        h = subprocess.run(['git', 'hash-object', '-w', '--stdin'], input=staged, capture_output=True, text=True, check=True).stdout.strip()
        subprocess.run(['git', 'update-index', '--cacheinfo', f'100644,{h},{f}'], check=True)
    subprocess.run(['git', 'add', f'public/moves/{mid}.png'], check=True)
    print(f'{mid}: {f} (tracked={tracked})')
    break
else:
    sys.exit(f'{mid}: id not found')
