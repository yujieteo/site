"""Where the errands scripts read and write."""

import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
RESEARCH = ROOT / "research/errands"
SEARCHES = RESEARCH / "raw/searches.jsonl.gz"
ADVICE = RESEARCH / "advice.tsv"
SITE = ROOT / "static/public/singapore-errands"


def cache():
    """The folder for downloads. It must be outside the repository."""
    c = os.environ.get("ERRANDS_CACHE")
    if not c:
        sys.exit(
            "Set ERRANDS_CACHE to a folder outside the repository. fetch.py fills it."
        )
    return Path(c)
