"""List the searches that are not saved yet, or that failed, as a JSON queue for the page loop.
Usage: missing.py [COLLECTOR_FILE]   (default: the packed file in the repository)
A search that opened one shop directly counts as saved."""

import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import parse

q = json.load(open(Path(__file__).resolve().parent / "queries.json"))
Q = parse.load_queries(sys.argv[1] if len(sys.argv) > 1 else None)
want = [
    (f"{c}|{s}|{t}", f"{s} in {t}, Singapore")
    for t in q["towns"]
    for c, s in q["terms"]
]
miss = [
    dict(k=k, q=text)
    for k, text in want
    if k not in Q
    or (
        Q[k].get("fail")
        and "/maps/place/" not in (Q[k].get("page") or {}).get("url", "")
    )
]
print(
    len(want),
    "wanted,",
    len(Q),
    "saved,",
    len(miss),
    "missing or failed",
    file=sys.stderr,
)
print(json.dumps(miss, separators=(",", ":")))
