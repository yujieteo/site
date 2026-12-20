#!/usr/bin/env bun
// Zero-dependency headless Chrome/Chromium CDP smoke test for interactive pages under real httpd.conf CSP.
// Usage: bun scripts/smoke-browser.ts [--out EXISTING_DIR]
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createSiteServer } from "./dev.ts";

interface RouteCheck {
  path: string;
  selector: string;
  minTextOrChildren: boolean;
}

const ROUTES: readonly RouteCheck[] = [
  { path: "/", selector: "main#main ol.featured li", minTextOrChildren: true },
  { path: "/speed-read/", selector: "#reader form, #reader input, #reader button", minTextOrChildren: true },
  { path: "/wordle-solver/", selector: "#wordle-solver button, #wordle-solver input", minTextOrChildren: true },
  { path: "/singapore-city-agent/", selector: "#sg-city-agent canvas, #sg-city-agent button", minTextOrChildren: true },
  { path: "/ordinary-life-lab/", selector: "#ordinary-life-lab button, #ordinary-life-lab select", minTextOrChildren: true },
  { path: "/minute-cryptic/", selector: "#minute-cryptic button, #minute-cryptic input", minTextOrChildren: true },
  { path: "/hanabi/", selector: "body", minTextOrChildren: true },
  { path: "/essays/singapore-food/", selector: 'figure[data-kind="sgfood"] select, figure[data-kind="sgfood"] input', minTextOrChildren: true },
];

function findChrome(): string | null {
  const candidates = [
    process.env.CHROME_BIN,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    Bun.which("chromium"),
    Bun.which("google-chrome"),
    Bun.which("google-chrome-stable"),
  ].filter((c): c is string => Boolean(c));
  for (const bin of candidates) {
    if (existsSync(bin)) return bin;
  }
  return null;
}

class CdpClient {
  private ws: WebSocket;
  private nextId = 1;
  private pending = new Map<number, { resolve: (v: unknown) => void; reject: (e: Error) => void }>();
  private listeners = new Map<string, ((params: Record<string, unknown>) => void)[]>();

  private constructor(ws: WebSocket) {
    this.ws = ws;
    ws.onmessage = (ev) => {
      const msg = JSON.parse(String(ev.data)) as { id?: number; result?: unknown; error?: { message?: string }; method?: string; params?: Record<string, unknown> };
      if (msg.id !== undefined) {
        const p = this.pending.get(msg.id);
        if (!p) return;
        this.pending.delete(msg.id);
        if (msg.error) p.reject(new Error(msg.error.message ?? "CDP error"));
        else p.resolve(msg.result);
      } else if (msg.method) {
        for (const fn of this.listeners.get(msg.method) ?? []) fn(msg.params ?? {});
      }
    };
  }

  static async connect(wsUrl: string): Promise<CdpClient> {
    const ws = new WebSocket(wsUrl);
    await new Promise<void>((resolve, reject) => {
      ws.onopen = () => resolve();
      ws.onerror = () => reject(new Error(`failed to connect to CDP at ${wsUrl}`));
    });
    return new CdpClient(ws);
  }

  on(method: string, fn: (params: Record<string, unknown>) => void): void {
    const list = this.listeners.get(method) ?? [];
    list.push(fn);
    this.listeners.set(method, list);
  }

  send<T = Record<string, unknown>>(method: string, params: Record<string, unknown> = {}): Promise<T> {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve: (v) => resolve(v as T), reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  close(): void {
    this.ws.close();
  }
}

async function waitForDevTools(port: number, deadlineMs: number): Promise<string> {
  const start = Date.now();
  while (Date.now() - start < deadlineMs) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      if (res.ok) {
        const list = (await res.json()) as { type?: string; webSocketDebuggerUrl?: string }[];
        const page = list.find((t) => t.type === "page" && t.webSocketDebuggerUrl);
        if (page?.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
      }
    } catch {
      // Chrome still booting
    }
    await Bun.sleep(100);
  }
  throw new Error(`Chrome DevTools did not respond on port ${port} within ${deadlineMs}ms`);
}

async function main(): Promise<void> {
  const chromeBin = findChrome();
  if (!chromeBin) {
    console.error("smoke-browser: Chrome/Chromium not found (set CHROME_BIN to override)");
    process.exit(1);
  }

  let outDir = "";
  let ownsOut = false;
  const outIdx = Bun.argv.indexOf("--out");
  if (outIdx >= 0 && Bun.argv[outIdx + 1]) {
    outDir = Bun.argv[outIdx + 1] ?? "";
  } else {
    outDir = mkdtempSync(join(tmpdir(), "site-smoke-"));
    ownsOut = true;
    const built = Bun.spawnSync([process.execPath, "src/build.ts", "--out", outDir], { stdout: "inherit", stderr: "inherit" });
    if (built.exitCode !== 0) {
      rmSync(outDir, { recursive: true, force: true });
      process.exit(1);
    }
  }

  const profileDir = mkdtempSync(join(tmpdir(), "site-chrome-"));
  const server = createSiteServer(outDir, { port: 0 });
  const baseUrl = `http://${server.hostname}:${server.port}`;

  // Pick a free debug port via a transient Bun TCP listener.
  const probe = Bun.serve({ hostname: "127.0.0.1", port: 0, fetch: () => new Response("") });
  const debugPort = probe.port ?? 9222;
  probe.stop(true);

  const chrome = Bun.spawn(
    [
      chromeBin,
      "--headless=new",
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-background-networking",
      "--disable-extensions",
      "--disable-sync",
      "--use-gl=angle",
      "--use-angle=swiftshader",
      "--enable-unsafe-swiftshader",
      `--user-data-dir=${profileDir}`,
      `--remote-debugging-port=${debugPort}`,
      "about:blank",
    ],
    { stdout: "ignore", stderr: "ignore" },
  );

  const failures: string[] = [];
  let cdp: CdpClient | null = null;
  try {
    const wsUrl = await waitForDevTools(debugPort, 15_000);
    cdp = await CdpClient.connect(wsUrl);
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");
    await cdp.send("Log.enable");
    await cdp.send("Network.enable");

    let currentRoute = "";
    const routeErrors: string[] = [];

    cdp.on("Runtime.exceptionThrown", (params) => {
      const details = params.exceptionDetails as { text?: string; exception?: { description?: string } } | undefined;
      routeErrors.push(`exception: ${details?.exception?.description ?? details?.text ?? "unknown"}`);
    });
    cdp.on("Runtime.consoleAPICalled", (params) => {
      if (params.type === "error") {
        const args = (params.args as { value?: unknown; description?: string }[] | undefined) ?? [];
        routeErrors.push(`console.error: ${args.map((a) => String(a.value ?? a.description ?? "")).join(" ")}`);
      }
    });
    cdp.on("Log.entryAdded", (params) => {
      const entry = params.entry as { level?: string; source?: string; text?: string } | undefined;
      if (entry?.level === "error" || entry?.source === "security") {
        routeErrors.push(`log[${entry.source ?? "?"}]: ${entry.text ?? ""}`);
      }
    });
    cdp.on("Network.loadingFailed", (params) => {
      if (!params.canceled) {
        routeErrors.push(`network failed: ${String(params.errorText ?? "unknown")}`);
      }
    });
    cdp.on("Network.responseReceived", (params) => {
      const res = params.response as { url?: string; status?: number } | undefined;
      if (res?.url?.startsWith(baseUrl) && (res.status ?? 0) >= 400) {
        routeErrors.push(`HTTP ${res.status} for ${res.url.slice(baseUrl.length)}`);
      }
    });

    for (const route of ROUTES) {
      currentRoute = route.path;
      routeErrors.length = 0;

      const loaded = new Promise<void>((resolve) => {
        const done = () => resolve();
        cdp?.on("Page.loadEventFired", done);
        setTimeout(done, 10_000);
      });
      await cdp.send("Page.navigate", { url: `${baseUrl}${route.path}` });
      await loaded;

      // Poll briefly for async module/data hydration (up to 4s).
      let matched = false;
      const pollEnd = Date.now() + 4000;
      while (Date.now() < pollEnd) {
        const evalRes = await cdp.send<{ result?: { value?: boolean } }>("Runtime.evaluate", {
          expression: `Boolean(document.querySelector(${JSON.stringify(route.selector)}))`,
          returnByValue: true,
        });
        if (evalRes.result?.value === true) {
          matched = true;
          break;
        }
        await Bun.sleep(100);
      }

      if (!matched) {
        routeErrors.push(`selector "${route.selector}" never appeared`);
      }

      if (routeErrors.length > 0) {
        for (const err of routeErrors) failures.push(`${currentRoute}: ${err}`);
        console.error(`FAIL ${currentRoute}: ${routeErrors.join("; ")}`);
      } else {
        console.log(`PASS ${currentRoute}`);
      }
    }
  } finally {
    cdp?.close();
    chrome.kill();
    await chrome.exited;
    server.stop(true);
    rmSync(profileDir, { recursive: true, force: true });
    if (ownsOut) rmSync(outDir, { recursive: true, force: true });
  }

  if (failures.length > 0) {
    console.error(`smoke-browser: ${failures.length} failure(s)`);
    process.exit(1);
  }
  console.log(`smoke-browser: ${ROUTES.length} routes passed under strict CSP`);
}

await main();
