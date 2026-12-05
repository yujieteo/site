"""Pack a collector file into research/errands/raw/searches.jsonl.gz.
Usage: pack.py COLLECTOR_FILE [COLLECTOR_FILE ...]
It keeps the best record of each search, drops adverts, and drops review text, which the guide does not use."""

import gzip
import io
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import parse
import paths

ICON = re.compile(r"[\ue000-\uf8ff]")
CUT = ("Suggest an edit", "Review summary", "Add missing information", "Photos\n")


def clean_card(c):
    lines = []
    for x in c["t"].split("\n"):
        x = ICON.sub("", x).strip()
        if not x or x in ("Website", "Directions"):
            continue
        if x.startswith(('"', "\u201c")):  # a line from a review
            break
        lines.append(x)
    return {"n": c["n"], "h": c["h"], "t": "\n".join(lines)}


def main(files):
    best = {}
    for f in files:
        for k, r in parse.load_queries(f).items():
            old = best.get(k)
            if (
                old is None
                or (old.get("fail") and not r.get("fail"))
                or (not r.get("fail") and len(r["cards"]) >= len(old["cards"]))
            ):
                best[k] = r
    out = []
    for k, r in sorted(best.items(), key=lambda kv: kv[1]["at"]):
        rec = {"k": r["k"], "q": r["q"], "at": r["at"], "end": bool(r.get("end"))}
        rec["cards"] = [
            clean_card(c)
            for c in r["cards"]
            if "Sponsored" not in c["t"].split("\n")[:3]
        ]
        if r.get("fail"):
            rec["fail"] = True
            pg = r.get("page") or {}
            if "/maps/place/" in pg.get(
                "url", ""
            ):  # the search opened one shop, not a list
                text = pg.get("text", "")
                cut = min(
                    [i for i in (text.find(m) for m in CUT) if i >= 0] or [len(text)]
                )
                rec["page"] = {
                    "url": pg["url"].split("?")[0],
                    "h1": pg.get("h1", ""),
                    "text": text[:cut],
                }
        out.append(rec)
    buf = io.BytesIO()
    with gzip.GzipFile(fileobj=buf, mode="wb", mtime=0, compresslevel=9) as f:
        for rec in out:
            f.write(
                (
                    json.dumps(rec, ensure_ascii=False, separators=(",", ":")) + "\n"
                ).encode()
            )
    paths.SEARCHES.parent.mkdir(parents=True, exist_ok=True)
    paths.SEARCHES.write_bytes(buf.getvalue())
    print(
        len(out),
        "searches ->",
        paths.SEARCHES.relative_to(paths.ROOT),
        len(buf.getvalue()),
        "bytes",
    )


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    main(sys.argv[1:])
