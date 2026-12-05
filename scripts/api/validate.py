#!/usr/bin/env python3
"""Independent-parser checks for the built machine interfaces of teoyujie.org.

Validates:
  1. atom.xml with feedparser (bozo == 0, Atom 1.0, required entry fields & links).
  2. sitemap.xml against Sitemaps 0.9 structure and built files on disk.
  3. Every local /api/ table loaded strictly from api/datapackage.json via:
     - exact bytes and sha256 hash check,
     - duckdb read_csv() using dialect.delimiter and dialect.header,
     - sqlite3 .import (.mode ascii, tab/newline separators),
     - awk -F'\\t' column-count check on every line.
"""

from __future__ import annotations

import hashlib
import json
import re
import subprocess
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

import duckdb
import feedparser

SITE = "https://teoyujie.org"
SITEMAP_NS = "http://www.sitemaps.org/schemas/sitemap/0.9"
DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")


def check_atom(out: Path) -> None:
    atom_path = out / "atom.xml"
    if not atom_path.is_file():
        raise AssertionError(f"missing {atom_path}")
    parsed = feedparser.parse(str(atom_path))
    if parsed.bozo:
        exc = getattr(parsed, "bozo_exception", None)
        raise AssertionError(f"atom.xml bozo={parsed.bozo}: {exc}")
    if parsed.version != "atom10":
        raise AssertionError(f"expected atom10, got {parsed.version!r}")
    if len(parsed.entries) == 0:
        raise AssertionError("atom.xml has 0 entries")
    for entry in parsed.entries:
        if not entry.get("title") or not entry.get("link") or not entry.get("summary"):
            raise AssertionError(
                f"atom.xml entry missing required fields: {entry.get('id')}"
            )
        types = {
            link.get("type")
            for link in entry.get("links", [])
            if link.get("rel") == "alternate"
        }
        for required_type in ("text/html", "text/markdown", "text/plain"):
            if required_type not in types:
                raise AssertionError(
                    f"atom.xml entry {entry.get('id')} missing alternate {required_type}"
                )
    print(
        f"feedparser OK: atom.xml bozo=0 version={parsed.version} entries={len(parsed.entries)}"
    )


def check_sitemap(out: Path) -> None:
    sm_path = out / "sitemap.xml"
    if not sm_path.is_file():
        raise AssertionError(f"missing {sm_path}")
    root = ET.parse(sm_path).getroot()
    if root.tag != f"{{{SITEMAP_NS}}}urlset":
        raise AssertionError(f"unexpected sitemap root tag: {root.tag}")
    seen: set[str] = set()
    urls = root.findall(f"{{{SITEMAP_NS}}}url")
    if not urls:
        raise AssertionError("sitemap.xml has 0 <url> entries")
    for url_el in urls:
        loc_el = url_el.find(f"{{{SITEMAP_NS}}}loc")
        mod_el = url_el.find(f"{{{SITEMAP_NS}}}lastmod")
        if loc_el is None or not loc_el.text:
            raise AssertionError("sitemap.xml <url> missing <loc>")
        loc = loc_el.text
        if not loc.startswith(f"{SITE}/"):
            raise AssertionError(f"sitemap.xml <loc> outside {SITE}: {loc}")
        if loc in seen:
            raise AssertionError(f"sitemap.xml duplicate <loc>: {loc}")
        seen.add(loc)
        if mod_el is None or not mod_el.text or not DATE_RE.match(mod_el.text):
            raise AssertionError(
                f"sitemap.xml invalid <lastmod> for {loc}: {mod_el.text if mod_el is not None else None}"
            )
        rel = loc[len(SITE) + 1 :]
        target = (
            out / rel / "index.html" if rel == "" or rel.endswith("/") else out / rel
        )
        if not target.is_file():
            raise AssertionError(
                f"sitemap.xml points to missing file: {loc} -> {target}"
            )
    print(f"sitemap OK: {len(seen)} canonical URLs verified on disk")


def check_tables(out: Path) -> None:
    dp_path = out / "api" / "datapackage.json"
    dp = json.loads(dp_path.read_text(encoding="utf-8"))
    con = duckdb.connect()
    checked = 0
    for res in dp["resources"]:
        rel = res["path"]
        if rel.startswith("http://") or rel.startswith("https://"):
            continue
        fpath = dp_path.parent / rel
        raw = fpath.read_bytes()
        expected_bytes = res.get("bytes")
        if len(raw) != expected_bytes:
            raise AssertionError(
                f"{res['name']}: bytes={len(raw)} != datapackage {expected_bytes}"
            )
        actual_hash = f"sha256:{hashlib.sha256(raw).hexdigest()}"
        if actual_hash != res.get("hash"):
            raise AssertionError(
                f"{res['name']}: hash={actual_hash} != datapackage {res.get('hash')}"
            )

        dialect = res.get("dialect", {})
        delim = dialect.get("delimiter", "\t")
        header = bool(dialect.get("header", True))
        expected_cols = [f["name"] for f in res["schema"]["fields"]]

        # 1. DuckDB strict CSV/TSV loader using datapackage dialect (IANA TSV: no quoting).
        rel_duck = con.execute(
            "SELECT * FROM read_csv(?, delim=?, quote='', header=?, strict_mode=true, all_varchar=true)",
            [str(fpath), delim, header],
        )
        duck_cols = [desc[0] for desc in rel_duck.description]
        duck_rows = len(rel_duck.fetchall())
        if duck_cols != expected_cols:
            raise AssertionError(
                f"{res['name']}: duckdb columns {duck_cols} != schema {expected_cols}"
            )

        # 2. SQLite3 .import in unquoted ASCII mode with tab/newline separators.
        sql = f'.mode ascii\n.separator "\\t" "\\n"\n.import {fpath} t\nSELECT count(*) FROM t;\n'
        sq = subprocess.run(
            ["sqlite3", ":memory:"],
            input=sql,
            capture_output=True,
            text=True,
            check=False,
        )
        if sq.returncode != 0 or sq.stderr.strip():
            raise AssertionError(
                f"{res['name']}: sqlite3 error rc={sq.returncode} err={sq.stderr.strip()}"
            )
        sq_rows = int(sq.stdout.strip())
        if sq_rows != duck_rows:
            raise AssertionError(
                f"{res['name']}: sqlite3 rows={sq_rows} != duckdb rows={duck_rows}"
            )

        # 3. awk -F'\t' column-count check across every line (header + data).
        awk = subprocess.run(
            [
                "awk",
                "-F\t",
                f'NF != {len(expected_cols)} {{ print NR ":" NF }}',
                str(fpath),
            ],
            capture_output=True,
            text=True,
            check=False,
        )
        if awk.returncode != 0 or awk.stdout.strip():
            raise AssertionError(
                f"{res['name']}: awk NF mismatch: {awk.stdout.strip()[:200]}"
            )

        print(
            f"  table {res['name']:24s} rows={duck_rows:5d} cols={len(expected_cols):2d} (duckdb=sqlite3=awk OK)"
        )
        checked += 1
    print(
        f"tables OK: {checked} local /api/ tables verified via duckdb, sqlite3, and awk"
    )


def main() -> int:
    if len(sys.argv) != 2:
        print("usage: validate.py BUILT_DIR", file=sys.stderr)
        return 2
    out = Path(sys.argv[1])
    check_atom(out)
    check_sitemap(out)
    check_tables(out)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
