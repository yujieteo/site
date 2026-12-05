"""Fetch pages with a disk cache outside the repository and at most one request a second per host."""

import hashlib
import json
import os
import subprocess
import sys
import threading
import time
import urllib.parse
from datetime import date
from pathlib import Path

CACHE = Path(os.environ.get("SGFOOD_CACHE", Path.home() / ".cache/singapore-food"))
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15"
GAP = 1.05
_last: dict[str, float] = {}
_locks: dict[str, threading.Lock] = {}
_guard = threading.Lock()


def path_of(url: str) -> Path:
    host = urllib.parse.urlsplit(url).netloc.removeprefix("www.")
    return CACHE / "pages" / host / (hashlib.sha1(url.encode()).hexdigest() + ".html")


def cached(url: str) -> bool:
    return path_of(url).exists()


def fetch(url: str, offline: bool = False) -> tuple[str, dict]:
    """The page text and {status, final, fetched}. Only a 200 answer is cached."""
    key = path_of(url)
    meta = key.with_suffix(".json")
    if key.exists():
        return key.read_text(errors="replace"), json.loads(
            meta.read_text()
        ) if meta.exists() else {"status": 200}
    if offline:
        return "", {"status": 0}
    host = urllib.parse.urlsplit(url).netloc
    with _guard:
        lock = _locks.setdefault(host, threading.Lock())
    with lock:
        wait = GAP - (time.time() - _last.get(host, 0))
        if wait > 0:
            time.sleep(wait)
        info = {"status": 0, "final": url, "fetched": date.today().isoformat()}
        # curl, not urllib: some of these hosts refuse Python's TLS handshake.
        try:
            run = subprocess.run(
                [
                    "curl",
                    "-sL",
                    "--compressed",
                    "-m",
                    "60",
                    "-A",
                    UA,
                    "-H",
                    "Accept-Language: en-SG,en;q=0.9",
                    "-w",
                    "\n%{http_code} %{url_effective}",
                    url,
                ],
                capture_output=True,
                timeout=90,
            )
            body, _, tail = run.stdout.rpartition(b"\n")
            code, _, final = tail.decode().partition(" ")
            info.update(status=int(code or 0), final=final or url)
        except Exception as e:  # a network error is not cached
            _last[host] = time.time()
            print(f"  fetch failed {url}: {e}", file=sys.stderr)
            return "", info
        _last[host] = time.time()
    text = body.decode("utf-8", errors="replace")
    if info["status"] == 200:
        key.parent.mkdir(parents=True, exist_ok=True)
        key.write_text(text)
        meta.write_text(json.dumps(info))
    return text, info
