"""PNG cover to an upload-friendly JPEG. usage: cover_jpg.py <cover.png> <cover.jpg>"""
import sys

from PIL import Image

im = Image.open(sys.argv[1]).convert("RGB")
assert im.size == (1080, 1920), im.size
im.save(sys.argv[2], quality=93, subsampling=0, optimize=True)
print(sys.argv[2], im.size)
