"""SingStat inputs: the consumer price index and the average retail prices of hawker dishes.

Uses the fetch code of scripts/tampines/prices.py with a fresh download, and writes
research/singapore-food/raw/cpi.tsv and singstat_dishes.tsv.

Run:  PRICES_CACHE=$HOME/.cache/singapore-food/singstat python3 scripts/singapore-food/official.py
"""

import sys
from pathlib import Path

sys.path.append(str(Path(__file__).resolve().parents[1] / "tampines"))
import prices  # noqa: E402

prices.RAW = Path(__file__).resolve().parents[2] / "research/singapore-food/raw"
prices.RAW.mkdir(parents=True, exist_ok=True)
prices.task_a()
prices.task_b()
