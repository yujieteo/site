"""Join reviewed directory corrections by immutable branch key, leaving the fit intact."""

import json
from pathlib import Path

BASE = Path(__file__).resolve().parents[2] / "research/singapore-food/raw"


def directory_identity(places):
    corrections = json.loads((BASE / "directory_identity.json").read_text())
    by_key = {(r["name"], r["postal"], r["unit"]): r for r in places}
    result = {}
    for record in corrections:
        branch = by_key.get(tuple(record["branch"]))
        if branch is not None:
            result[branch["id"]] = {k: v for k, v in record.items() if k != "branch"}
    return result
