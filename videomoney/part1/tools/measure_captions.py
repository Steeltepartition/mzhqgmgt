"""Measures where the captions land in the frame.

Renders every word at the moment it is active, captions only on black, and takes the
bounding box of everything that is not black (letters, outline, offset shadow).

    python measure_captions.py <remotion-template dir> <words.json> <out.json>
"""
import json
import math
import subprocess
import sys
from pathlib import Path

from PIL import Image

project, words_path, out_path = Path(sys.argv[1]), sys.argv[2], sys.argv[3]
FPS, LEAD, SCALE = 30, 0.03, 0.5
data = json.load(open(words_path, encoding="utf-8"))
frames = sorted({math.ceil((w["start"] - LEAD + 0.1) * FPS) for w in data["words"]})
stills = project / "out" / "caption-check"
if stills.exists():
    for f in stills.glob("*.jpg"):
        f.unlink()
props = json.dumps({"captions": True, "grain": False, "guides": False, "audio": False, "picture": False})
subprocess.run(
    ["node", "scripts/stills.mjs", "Part1", str(stills), str(SCALE), f"--props={props}", *map(str, frames)],
    cwd=project, check=True, stdout=subprocess.DEVNULL,
)

left, top, right, bottom = 10**6, 10**6, -1, -1
widest = (0, None)
for f in sorted(stills.glob("f*.jpg")):
    box = Image.open(f).convert("L").point(lambda v: 255 if v > 36 else 0).getbbox()
    if not box:
        continue
    x0, y0, x1, y1 = (round(v / SCALE) for v in box)
    left, top, right, bottom = min(left, x0), min(top, y0), max(right, x1), max(bottom, y1)
    if x1 - x0 > widest[0]:
        widest = (x1 - x0, int(f.stem[1:]))

result = {
    "frames_measured": len(frames),
    "caption_bounds_px": {"left": left, "top": top, "right": right, "bottom": bottom},
    "margins_px": {"left": left, "top": top, "right": 1080 - right, "bottom": 1920 - bottom},
    "widest_line_px": widest[0],
    "widest_at_frame": widest[1],
    "includes": "letters, 6.5 px outline, offset shadow and the active-word pop",
}
json.dump(result, open(out_path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(json.dumps(result, ensure_ascii=False))
