"""How much of the style's grain the master keeps, against the rendered picture.

    python grain_check.py <picture.mp4> <master.mp4>

Grain is measured as the standard deviation of the luminance residual (frame minus a
4 px blur) on two flat patches, at three moments of the film.
"""
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

picture, master = sys.argv[1], sys.argv[2]
TIMES = [21.0, 24.5, 28.0]
PATCHES = {"wall": (90, 240, 390, 440), "floor": (90, 1520, 390, 1720)}


def grain(path):
    values = {k: [] for k in PATCHES}
    with tempfile.TemporaryDirectory() as tmp:
        for i, t in enumerate(TIMES):
            png = Path(tmp) / f"{i}.png"
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(t), "-i", path, "-frames:v", "1", str(png)], check=True)
            img = Image.open(png).convert("L")
            for name, box in PATCHES.items():
                crop = img.crop(box)
                residual = np.asarray(crop, dtype=np.float32) - np.asarray(crop.filter(ImageFilter.GaussianBlur(4)), dtype=np.float32)
                values[name].append(float(residual.std()))
    return {k: round(float(np.mean(v)), 2) for k, v in values.items()}


ref, got = grain(picture), grain(master)
kept = {k: round(got[k] / ref[k], 2) for k in ref}
print({"rendered_sigma": ref, "master_sigma": got, "kept": kept})
