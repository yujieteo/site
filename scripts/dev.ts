#!/usr/bin/env bun
// Local preview server with watch-rebuild and exact OpenBSD httpd.conf CSP / MIME / gzip-static semantics.
// Usage: bun scripts/dev.ts [--port 8000] [--no-drafts] [--no-watch]
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync, watch } from "node:fs";
import { tmpdir } from "node:os";
import { extname, join, resolve } from "node:path";

const DEFAULT_CSP = "default-src 'self'; img-src 'self' data:; frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'";
const SPEED_READ_CSP = "default-src 'self'; connect-src 'self' https://arxiv.org; img-src 'self' data:; frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'";

const MIME_TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".htm": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".wasm": "application/wasm",
  ".gz": "application/gzip",
  ".asc": "text/plain; charset=utf-8",
  ".opml": "application/xml; charset=utf-8",
};

export interface SiteServerOptions {
  port?: number;
  hostname?: string;
}

export function createSiteServer(rootDir: string, opts: SiteServerOptions = {}) {
  const root = resolve(rootDir);
  return Bun.serve({
    hostname: opts.hostname ?? "127.0.0.1",
    port: opts.port ?? 8000,
    fetch(req) {
      const url = new URL(req.url);
      let pathname: string;
      try {
        pathname = decodeURIComponent(url.pathname);
      } catch {
        return new Response("Bad Request", { status: 400 });
      }
      if (pathname.includes("\0")) return new Response("Bad Request", { status: 400 });

      const headers = new Headers({
        "X-Content-Type-Options": "nosniff",
        "Referrer-Policy": "no-referrer",
        "X-Frame-Options": "SAMEORIGIN",
        "Cross-Origin-Opener-Policy": "same-origin",
        "Cross-Origin-Resource-Policy": "same-origin",
        "Content-Security-Policy": pathname.startsWith("/speed-read/") ? SPEED_READ_CSP : DEFAULT_CSP,
        "Cache-Control": "no-cache",
      });

      const rel = pathname.replace(/^\/+/, "");
      let candidate = resolve(root, rel);
      if (candidate !== root && !candidate.startsWith(`${root}/`)) {
        return new Response("Forbidden", { status: 403, headers });
      }

      if (existsSync(candidate) && statSync(candidate).isDirectory()) {
        if (!pathname.endsWith("/")) {
          headers.set("Location", `${pathname}/${url.search}`);
          return new Response(null, { status: 301, headers });
        }
        candidate = join(candidate, "index.html");
      }

      if (!existsSync(candidate) || !statSync(candidate).isFile()) {
        const err404 = join(root, "errdocs", "404.html");
        headers.set("Content-Type", "text/html; charset=utf-8");
        const body = existsSync(err404) ? readFileSync(err404) : "Not Found";
        return new Response(body, { status: 404, headers });
      }

      const ext = extname(candidate).toLowerCase();
      if (pathname === "/atom.xml") headers.set("Content-Type", "application/atom+xml; charset=utf-8");
      else headers.set("Content-Type", MIME_TYPES[ext] ?? "application/octet-stream");

      const acceptEnc = req.headers.get("accept-encoding") ?? "";
      const gzSibling = `${candidate}.gz`;
      if (!candidate.endsWith(".gz") && /\bgzip\b/i.test(acceptEnc) && existsSync(gzSibling)) {
        headers.set("Content-Encoding", "gzip");
        headers.set("Vary", "Accept-Encoding");
        return new Response(Bun.file(gzSibling), { status: 200, headers });
      }

      return new Response(Bun.file(candidate), { status: 200, headers });
    },
  });
}

async function runBuild(outDir: string, drafts: boolean): Promise<boolean> {
  const t0 = performance.now();
  const args = [process.execPath, "src/build.ts", "--out", outDir];
  if (drafts) args.push("--drafts");
  const proc = Bun.spawn(args, { stdout: "inherit", stderr: "inherit" });
  const code = await proc.exited;
  const elapsed = ((performance.now() - t0) / 1000).toFixed(2);
  if (code === 0) console.log(`dev: rebuilt in ${elapsed}s`);
  else console.error(`dev: build failed (exit ${code}) after ${elapsed}s`);
  return code === 0;
}

if (import.meta.main) {
  let port = 8000;
  let drafts = true;
  let doWatch = true;
  const args = Bun.argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === "--port") {
      const value = Number(args[++i]);
      if (!Number.isInteger(value) || value < 0 || value > 65535) {
        console.error("--port must be an integer between 0 and 65535");
        process.exit(2);
      }
      port = value;
    } else if (arg === "--no-drafts") drafts = false;
    else if (arg === "--no-watch") doWatch = false;
    else {
      console.error(`unknown option: ${arg}`);
      process.exit(2);
    }
  }

  const outDir = mkdtempSync(join(tmpdir(), "site-dev-"));
  const cleanup = () => rmSync(outDir, { recursive: true, force: true });
  process.on("SIGINT", () => {
    cleanup();
    process.exit(0);
  });
  process.on("SIGTERM", () => {
    cleanup();
    process.exit(0);
  });

  if (!(await runBuild(outDir, drafts))) {
    cleanup();
    process.exit(1);
  }

  const server = createSiteServer(outDir, { port });
  console.log(`dev: serving ${outDir} at http://${server.hostname}:${server.port}/ (CSP + gzip-static enabled)`);

  if (doWatch) {
    let timer: ReturnType<typeof setTimeout> | null = null;
    let building = false;
    let queued = false;
    const trigger = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(async () => {
        if (building) {
          queued = true;
          return;
        }
        building = true;
        try {
          await runBuild(outDir, drafts);
        } finally {
          building = false;
          if (queued) {
            queued = false;
            trigger();
          }
        }
      }, 150);
    };

    for (const dir of ["src", "static", "posts", "notes"]) {
      if (!existsSync(dir)) continue;
      watch(dir, { recursive: true }, (_event, filename) => {
        if (!filename || filename.includes(".DS_Store")) return;
        trigger();
      });
    }
    console.log("dev: watching src/, static/, posts/, notes/");
  }
}
