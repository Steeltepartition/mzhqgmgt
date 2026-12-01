"""Step 5. Writes the timing module the Remotion project reads.

    python 05_gen_timing_ts.py <timing/words.json> <remotion-template/src/part1/timing.data.ts>
"""
import json
import sys
from pathlib import Path

data = json.load(open(sys.argv[1], encoding="utf-8"))
slim = {
    "duration": data["duration"],
    "words": [
        {"i": w["i"], "text": w["text"], "display": w["display"], "start": w["start"], "end": w["end"], "chunk": w["chunk"]}
        for w in data["words"]
    ],
    "chunks": [{"i": c["i"], "start": c["start"], "end": c["end"], "lines": c["lines"], "scale": c["scale"]} for c in data["chunks"]],
}
body = json.dumps(slim, ensure_ascii=False, indent=1)
Path(sys.argv[2]).write_text(
    f"/**\n * Generated from {Path(sys.argv[1]).resolve().parent.parent.name}/timing/words.json (forced alignment of the voiceover).\n"
    " * Do not edit by hand: re-run part1/tools/05_gen_timing_ts.py.\n */\n"
    f"export const TIMING_DATA = {body} as const;\n",
    encoding="utf-8",
)
print("written", sys.argv[2], len(slim["words"]), "words", len(slim["chunks"]), "chunks")
