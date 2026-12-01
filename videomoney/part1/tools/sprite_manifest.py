"""Lists exported sprites with their sizes.

    python sprite_manifest.py <assets dir with svg/ and png/> [prefix]

Writes <assets dir>/manifest.json: one entry per PNG (rendered at 2x) with its SVG twin.
"""
import json
import sys
from pathlib import Path

from PIL import Image

assets = Path(sys.argv[1])
prefix = sys.argv[2] if len(sys.argv) > 2 else ""
sprites = []
for png in sorted((assets / "png").glob(f"{prefix}*.png")):
    with Image.open(png) as image:
        width, height = image.size
    sprites.append(
        {
            "name": png.stem,
            "png": f"png/{png.name}",
            "svg": f"svg/{png.stem}.svg",
            "width": width // 2,
            "height": height // 2,
            "pngScale": 2,
        }
    )
(assets / "manifest.json").write_text(
    json.dumps({"style": "Flat Noir Grain", "count": len(sprites), "sprites": sprites}, ensure_ascii=False, indent=1) + "\n",
    encoding="utf-8",
)
print(len(sprites), "sprites in", assets / "manifest.json")
