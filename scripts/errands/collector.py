"""Usage: collector.py OUTFILE. Local collector for scripts/errands/page.js: appends each POST body as one line to a JSONL file. Listens on 127.0.0.1 only."""

import sys
import json
from http.server import BaseHTTPRequestHandler, HTTPServer

OUT = sys.argv[1]


class H(BaseHTTPRequestHandler):
    def _cors(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Headers", "*")
        self.send_header("Access-Control-Allow-Methods", "POST, GET, OPTIONS")
        self.send_header("Access-Control-Allow-Private-Network", "true")

    def do_OPTIONS(self):
        self.send_response(204)
        self._cors()
        self.end_headers()

    def do_GET(self):
        n = sum(1 for _ in open(OUT)) if __import__("os").path.exists(OUT) else 0
        self.send_response(200)
        self._cors()
        self.send_header("Content-Type", "text/plain")
        self.end_headers()
        self.wfile.write(str(n).encode())

    def do_POST(self):
        body = self.rfile.read(int(self.headers.get("Content-Length", 0))).decode(
            "utf-8", "replace"
        )
        if "urlencoded" in (self.headers.get("Content-Type") or ""):
            from urllib.parse import parse_qs

            body = parse_qs(body).get("d", [""])[0]
        lines = []
        try:
            v = json.loads(body)
            lines = (
                [json.dumps(x, ensure_ascii=False) for x in v]
                if isinstance(v, list)
                else [json.dumps(v, ensure_ascii=False)]
            )
        except Exception:
            lines = [json.dumps({"bad": body[:2000]})]
        with open(OUT, "a") as f:
            f.write("\n".join(lines) + "\n")
        body = "saved %d" % len(lines)
        self.send_response(200)
        self._cors()
        self.send_header("Content-Type", "text/plain")
        self.end_headers()
        self.wfile.write(body.encode())

    def log_message(self, *a):
        pass


HTTPServer(("127.0.0.1", 8765), H).serve_forever()
