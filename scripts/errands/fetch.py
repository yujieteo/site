"""Download the open data that the build needs into $ERRANDS_CACHE. A file that is already there is kept.
Usage: ERRANDS_CACHE=DIR python3 scripts/errands/fetch.py
data.gov.sg limits requests without a key, so the script waits 8 seconds between calls and backs off on HTTP 429.
The ACRA register is 27 files and about 670 MB."""

import json
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import acra
import paths

UA = "errands-guide-research/1.0"
DATASETS = {
    "planning.geojson": "d_2cc750190544007400b2cfd5d7f53209",  # URA Master Plan 2025 Planning Area Boundary (No Sea)
    "hdb.csv": "d_17f5382f26140b1fdae0ba2ef6239d2f",  # HDB Property Information
    "moneychangers.geojson": "d_f2dc6f340fcf53007e18dad9df92d229",  # MAS Locations of Money Changer
}
ACRA_COLLECTION = (
    "https://api-production.data.gov.sg/v2/public/api/collections/2/metadata"
)
OVERPASS = "https://overpass-api.de/api/interpreter"
AREA = '[out:json][timeout:170];area["ISO3166-1"="SG"][admin_level=2]->.sg;'
QUERIES = {
    "osm_background.json": AREA
    + '(way(area.sg)["highway"~"^(motorway|trunk|primary|secondary)$"];'
    'way(area.sg)["railway"~"^(subway|light_rail)$"]["service"!~"."];way(area.sg)["leisure"~"^(park|nature_reserve)$"];'
    'nwr(area.sg)["shop"="mall"];);out tags geom;',
    "osm_stations.json": AREA
    + '(nwr(area.sg)["railway"="station"];);out tags center geom;',
}
_last = [0.0]


def get(url, gap=8.0, tries=10, data=None):
    for i in range(tries):
        wait = _last[0] + gap - time.time()
        if wait > 0:
            time.sleep(wait)
        _last[0] = time.time()
        try:
            with urllib.request.urlopen(
                urllib.request.Request(url, data=data, headers={"User-Agent": UA}),
                timeout=300,
            ) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            print("  http", e.code, url[:90], file=sys.stderr)
            time.sleep(30 * (i + 1))
        except Exception as e:
            print("  error", e, file=sys.stderr)
            time.sleep(5 * (i + 1))
    raise RuntimeError(url)


def dataset(ds, path):
    if path.exists() and path.stat().st_size > 0:
        return
    base = f"https://api-open.data.gov.sg/v1/public/api/datasets/{ds}"
    get(f"{base}/initiate-download")
    for _ in range(60):
        d = json.loads(get(f"{base}/poll-download"))["data"]
        if d.get("url"):
            break
    else:
        raise RuntimeError("the download of " + ds + " never became ready")
    tmp = path.with_suffix(path.suffix + ".part")
    tmp.write_bytes(get(d["url"], gap=0))
    tmp.rename(path)
    print("fetched", path.name)


def main():
    cache = paths.cache()
    (cache / "acra").mkdir(parents=True, exist_ok=True)
    for name, ds in DATASETS.items():
        dataset(ds, cache / name)
    for name, query in QUERIES.items():
        path = cache / name
        if not path.exists():
            body = get(
                OVERPASS, gap=20, data=urllib.parse.urlencode({"data": query}).encode()
            )
            json.loads(body)  # Overpass answers a busy server with text, not JSON
            path.write_bytes(body)
            print("fetched", name)
    if not (cache / "acra_live.tsv").exists():
        col = json.loads(get(ACRA_COLLECTION))["data"]["collectionMetadata"]
        for ds in col["childDatasets"]:
            dataset(ds, cache / "acra" / f"{ds}.csv")
        acra.index()
    print("cache ready:", cache)


if __name__ == "__main__":
    main()
