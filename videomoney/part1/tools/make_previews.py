"""Representative frame of every shot, cut from the finished film.

    python make_previews.py <final.mp4> <edit-decision-list.json> <out dir>
"""
import json
import subprocess
import sys
from pathlib import Path

film, edl_path, out = sys.argv[1], sys.argv[2], Path(sys.argv[3])
out.mkdir(parents=True, exist_ok=True)
for old in out.glob("*.jpg"):
    old.unlink()
edl = json.load(open(edl_path, encoding="utf-8"))
for shot in edl["shots"]:
    # late in the shot, when everything it shows has arrived
    t = max(shot["start"], shot["end"] - 0.3)
    name = out / f"{shot['index']:02d}-{shot['id']}.jpg"
    subprocess.run(
        ["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.3f}", "-i", film, "-frames:v", "1",
         "-vf", "scale=720:1280:flags=lanczos", "-q:v", "3", str(name)],
        check=True,
    )
print(len(edl["shots"]), "previews in", out)
