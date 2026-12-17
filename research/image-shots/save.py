#!/usr/bin/env python3
"""Save an accepted Gemini image for one move and set its imageSrc.

usage: save.py <move-id> <path-to-downloaded-image> [note...]

- copies the download to ~/Desktop/judo throws/gemini-raw/<id>_<name> (raw kept)
- writes public/moves/<id>.png (1600x900, 128 colours)
- appends "moveId | path | note" to research/image-shots/accepted.md
  (the main session wires imageSrc into data/*.ts; this script never edits data files)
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

note = ' '.join(sys.argv[3:]) or 'ok'
acc = 'research/image-shots/accepted.md'
lines = open(acc).read().split('\n')
last = max(i for i, l in enumerate(lines) if l.startswith('|'))  # end of the table
lines.insert(last + 1, f'| {mid} | /moves/{mid}.png | {note} |')
open(acc, 'w').write('\n'.join(lines))
subprocess.run(['git', 'add', f'public/moves/{mid}.png', acc], check=True)
print(f'{mid}: saved public/moves/{mid}.png, logged in {acc}')
