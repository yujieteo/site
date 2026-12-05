"""Match places to live entities in the ACRA business register by exact normalised name plus the same street or building.
acra.py index  -> writes acra_live.tsv (live entities only) into $ERRANDS_CACHE;  the build imports match()."""

import csv
import glob
import re
import sys
import collections
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import paths

LIVE = {"Live", "Live Company", "Registered"}


def nname(s):
    s = s.lower().replace("&", " and ")
    s = re.sub(r"\(.*?\)|\[.*?\]", " ", s)
    s = re.sub(
        r"\b(pte|ltd|llp|private|limited|co|company|the|singapore|s'pore|sg)\b\.?",
        " ",
        s,
    )
    s = re.sub(r"[^a-z0-9 ]", " ", s)
    return " ".join(s.split())


def index():
    n = live = 0
    with open(paths.cache() / "acra_live.tsv", "w", newline="") as f:
        w = csv.writer(f, delimiter="\t", lineterminator="\n")
        for path in sorted(glob.glob(str(paths.cache() / "acra/*.csv"))):
            for r in csv.DictReader(open(path, encoding="utf-8", newline="")):
                n += 1
                st = r["entity_status_description"]
                if st in LIVE or st.startswith("Live"):
                    live += 1
                    w.writerow(
                        [
                            nname(r["entity_name"]),
                            r["entity_name"],
                            r["registration_incorporation_date"],
                            r["block"],
                            r["street_name"],
                            r["building_name"],
                            r["postal_code"],
                            r["primary_ssic_code"],
                            r["uen"],
                        ]
                    )
    print(n, "entities,", live, "live")


_IDX = None


def load():
    global _IDX
    if _IDX is None:
        _IDX = collections.defaultdict(list)
        for row in csv.reader(open(paths.cache() / "acra_live.tsv"), delimiter="\t"):
            _IDX[row[0]].append(row)
    return _IDX


def keys(name):
    """Name variants to try: whole name, and the part before a branch marker."""
    out = [nname(name)]
    head = re.split(r" @ | - | – | \| |, | at ", name)[0]
    if nname(head) not in out:
        out.append(nname(head))
    return [k for k in out if len(k) >= 5 and " " in k or len(k) >= 9]


def match(name, addr, norm_street):
    """Return (year, entity name) of the oldest live entity with the same name and the same street or building, else None."""
    idx = load()
    a = " " + norm_street(addr or "") + " "
    al = (addr or "").lower()
    best = None
    for k in keys(name):
        for row in idx.get(k, []):
            street = norm_street(row[4]) if row[4] not in ("", "na") else ""
            bld = row[5].lower() if row[5] not in ("", "na") else ""
            same = (street and " " + street + " " in a) or (
                bld and len(bld) > 5 and bld in al
            )
            if same and row[2][:4].isdigit():
                y = int(row[2][:4])
                if best is None or y < best[0]:
                    best = (y, row[1])
        if best:
            break
    return best


if __name__ == "__main__":
    index()
