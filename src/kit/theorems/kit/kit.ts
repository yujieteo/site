import { type UndoState, undoStep } from "./machines.ts";
import { typesetDataTex } from "../math.ts";
type Value = string | number | boolean;
export interface Field<T extends Value = Value> {
  type: "enum" | "integer" | "number" | "boolean" | "string";
  label: string;
  default: T;
  values?: readonly string[];
  min?: number;
  max?: number;
  step?: number;
}
export type Fields = Record<string, Field>;
type State = Record<string, Value>;
export type StateOf<F extends Fields> = { [K in keyof F]: F[K]["default"] };
export interface Frame {
  title: string;
  body?: string;
  key?: string;
  narration?: string;
  notes?: string;
}
export interface Report {
  meta: { title: string; subtitle?: string; voice?: string };
  narration?: string;
  notes?: string;
  setup: Frame[];
  method: Frame[];
  results: Frame[];
  checks: Frame[];
}
export interface Tool {
  name: string;
  description: string;
  inputSchema: unknown;
  annotations?: unknown;
  execute(input: Record<string, unknown>): Promise<unknown>;
}
interface Normalized<S extends State = State> {
  state: S;
  notices: string[];
}
export interface Example {
  id: string;
  label: string;
  state: Record<string, unknown>;
}


const UNDO_MS = 8000;

const PLURAL = new Intl.PluralRules("en");

function count(n: number, one: string, other: string = `${one}s`) { return `${n.toLocaleString("en")} ${PLURAL.select(n) === "one" ? one : other}`; }

function defaults<F extends Fields>(fields: F): StateOf<F> {
  const out: State = {};
  for (const [key, field] of Object.entries(fields)) out[key] = field.default;
  return out as StateOf<F>;
}

function coerce(field: Field, raw: unknown): Value | undefined {
  if (field.type === "enum") return typeof raw === "string" && (field.values ?? []).includes(raw) ? raw : undefined;
  if (field.type === "boolean") return raw === true || raw === "1" || raw === "true" ? true : raw === false || raw === "0" || raw === "false" ? false : undefined;
  if (field.type === "string") return typeof raw === "string" && raw.length <= 200 ? raw : undefined;
  const n = typeof raw === "number" ? raw : typeof raw === "string" && raw.trim() !== "" ? Number(raw) : NaN;
  if (!Number.isFinite(n) || (field.type === "integer" && !Number.isInteger(n))) return undefined;
  if ((field.min !== undefined && n < field.min) || (field.max !== undefined && n > field.max)) return undefined;
  return n;
}

const shown = (value: unknown) => (typeof value === "string" ? `"${value.slice(0, 40)}"` : String(value));

function normalize<F extends Fields>(fields: F, raw: Record<string, unknown>, base?: StateOf<F>): Normalized<StateOf<F>> {
  const start: State = base ?? defaults(fields);
  const state: State = {};
  const notices: string[] = [];
  for (const [key, field] of Object.entries(fields)) {
    if (!(key in raw) || raw[key] === undefined) {
      state[key] = start[key] as Value;
      continue;
    }
    const value = coerce(field, raw[key]);
    if (value === undefined) {
      state[key] = start[key] as Value;
      notices.push(`${field.label}: ${shown(raw[key])} is not a valid value, so it stays ${shown(start[key])}.`);
    } else state[key] = value;
  }
  for (const key of Object.keys(raw)) if (!(key in fields)) notices.push(`"${key.slice(0, 40)}" is not part of this view and is ignored.`);
  return { state: state as StateOf<F>, notices };
}

const text = (value: unknown) => (typeof value === "boolean" ? (value ? "1" : "0") : String(value));

function toHash<F extends Fields>(fields: F, state: StateOf<F>) {
  const base = defaults(fields);
  const parts = Object.keys(fields).filter((key) => state[key] !== base[key])
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(text(state[key]))}`);
  return parts.length ? `#${parts.join("&")}` : "";
}

function fromHash<F extends Fields>(fields: F, hash: string): Normalized<StateOf<F>> {
  const raw: Record<string, string> = {};
  for (const [key, value] of new URLSearchParams(hash.replace(/^#/, ""))) raw[key] = value;
  return normalize(fields, raw);
}

function toJson<F extends Fields>(spec: { slug: string, schemaVersion: number, fields: F }, state: StateOf<F>) {
  const ordered: State = {};
  for (const key of Object.keys(spec.fields)) ordered[key] = state[key] as Value;
  return `${JSON.stringify({ schemaVersion: spec.schemaVersion, visual: spec.slug, state: ordered }, null, 2)}\n`;
}

function fromJson<F extends Fields>(spec: { slug: string, schemaVersion: number, fields: F }, json: string): Normalized<StateOf<F>> {
  let doc: unknown;
  try {
    doc = JSON.parse(json);
  } catch {
    throw new Error("The file is not JSON.");
  }
  if (!doc || typeof doc !== "object" || Array.isArray(doc)) throw new Error("The file is not a saved view.");
  const file = doc as { visual?: unknown; schemaVersion?: unknown; state?: unknown };
  if (file.visual !== spec.slug) throw new Error(`The file is a view of ${shown(file.visual)}, not of ${spec.slug}.`);
  if (file.schemaVersion !== spec.schemaVersion) throw new Error(`The file uses schema version ${shown(file.schemaVersion)}; this page reads version ${spec.schemaVersion}.`);
  if (!file.state || typeof file.state !== "object" || Array.isArray(file.state)) throw new Error("The file has no state object.");
  return normalize(spec.fields, file.state as Record<string, unknown>);
}

const SECTIONS = [["setup", "Set-up"], ["method", "Method"], ["results", "Results"], ["checks", "Checks and takeaway"]] as const;

function renderMarkdown(report: Report) {
  const meta = report.meta;
  const out = [`# ${meta.title}`, ""];
  if (meta.subtitle) out.push(String(meta.subtitle), "");
  for (const [id, title] of SECTIONS) {
    out.push(`## ${title}`, "");
    for (const frame of report[id]) {
      out.push(`### ${frame.title}`, "");
      if (frame.body) out.push(String(frame.body).trim(), "");
      if (frame.key) out.push(`**Key:** ${String(frame.key).trim()}`, "");
    }
  }
  return `${out.join("\n").trim()}\n`;
}

interface StartSpec<F extends Fields, D> {
  slug: string;
  title: string;
  summary: string;
  schemaVersion: number;
  fields: F;
  derive(state: StateOf<F>): D;
  render(state: StateOf<F>, derived: D): void;
  report(state: StateOf<F>, derived: D): Report;
  bind?(app: App<F, D>): void;
  tools?: Tool[];
  commands?: { label: string; run(): void }[];
}

const byId = (id: string): HTMLElement | null => document.getElementById(id);

function save(name: string, body: string, type: string) {
  const url = URL.createObjectURL(new Blob([body], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

interface UndoBox {
  pending: (() => void) | null;
  state: UndoState;
  timer: ReturnType<typeof setTimeout> | undefined;
}

interface Core<F extends Fields> {
  set(patch: Record<string, unknown>, mode?: "push" | "replace"): void;
  load(next: Normalized<StateOf<F>>, mode: "push" | "replace" | "none"): void;
  reset(): void;
  json(): string;
  markdown(): string;
}

function drawFields(state: StateOf<Fields>) {
  for (const el of document.querySelectorAll("[data-field]")) {
    const key = el.getAttribute("data-field"), value = key ? state[key] : undefined;
    if (value === undefined) continue;
    if (el instanceof HTMLInputElement && el.type === "checkbox") el.checked = Boolean(value);
    else if (el instanceof HTMLInputElement || el instanceof HTMLSelectElement) { if (el !== document.activeElement || el.value !== "") el.value = text(value); }
    else if (el instanceof HTMLButtonElement) { const on = String(el.value === text(value)); el.setAttribute("aria-pressed", on); el.dataset.active = on; }
    else el.textContent = text(value);
  }
}

function typesetFormulas(say: (lines: string[]) => void) {
  try {
    typesetDataTex(document);
  } catch (e: unknown) {
    say([`The formula could not be typeset: ${String(e)}`]);
  }
}

function publishUrl(fields: Fields, state: StateOf<Fields>, mode: "push" | "replace") {
  const url = location.pathname + location.search + toHash(fields, state);
  if (url === location.pathname + location.search + location.hash) return;
  try {
    if (mode === "push") history.pushState(null, "", url);
    else history.replaceState(null, "", url);
  } catch {

  }
}

function offerUndo(undo: UndoBox, message: string, run: () => void) {
  const box = byId("undo"), label = byId("undo-text"), button = byId("undo-do");
  if (!box || !label || !button) return;
  clearTimeout(undo.timer);
  label.textContent = message;
  box.hidden = false;
  undo.pending = run;
  undo.state = undoStep(undo.state, { kind: "offer", message });
  undo.timer = setTimeout(() => { undo.state = undoStep(undo.state, { kind: "expire" }); box.hidden = undo.state.kind !== "offered"; undo.pending = null; }, UNDO_MS);
}

function bindUndo(undo: UndoBox) {
  byId("undo-do")?.addEventListener("click", () => {
    clearTimeout(undo.timer);
    const run = undo.pending;
    undo.pending = null;
    undo.state = undoStep(undo.state, { kind: "undo" });
    const box = byId("undo");
    if (box) box.hidden = undo.state.kind !== "offered";
    run?.();
  });
}

function bindFields<F extends Fields>(fields: F, app: Core<F>) {
  for (const el of document.querySelectorAll("[data-field]")) {
    const key = el.getAttribute("data-field") ?? "";
    if (!(key in fields)) continue;
    if (el instanceof HTMLButtonElement) el.addEventListener("click", () => app.set({ [key]: el.value }));
    else if (el instanceof HTMLInputElement && el.type === "checkbox") el.addEventListener("change", () => app.set({ [key]: el.checked }));
    else if (el instanceof HTMLInputElement && el.type === "range") el.addEventListener("input", () => app.set({ [key]: el.value }, "replace"));
    else if (el instanceof HTMLInputElement || el instanceof HTMLSelectElement) el.addEventListener("change", () => { if (el.value !== "") app.set({ [key]: el.value }); });
  }
}

function bindFile<F extends Fields, D>(spec: StartSpec<F, D>, app: Core<F>, tell: (line: string) => void) {
  const file = byId("load-json");
  if (file instanceof HTMLInputElement) file.addEventListener("change", async () => {
    const chosen = file.files?.[0];
    if (!chosen) return;
    try {
      app.load(fromJson(spec, await chosen.text()), "push");
      tell(`Loaded ${chosen.name}.`);
    } catch (e) {
      tell(`${chosen.name} was not loaded: ${e instanceof Error ? e.message : String(e)}`);
    }
    file.value = "";
  });
}

function bindExports<F extends Fields, D>(spec: StartSpec<F, D>, app: Core<F>) {
  const status = byId("export-status");

  const tell = (line: string) => { if (status) status.textContent = line; };

  const saveAs = (line: string, body: () => string, name: string, type: string) => {
    try {
      save(name, body(), type);
      tell(line);
    } catch (e) {
      tell(`Could not save ${name} here: ${String(e)}`);
    }
  };

  const copy = async (line: string, body: () => string) => {
    try {
      await navigator.clipboard.writeText(body());
      tell(line);
    } catch {
      tell("Could not copy here: use the Save button instead.");
    }
  };
  const commands = [
    { label: "Reset the view", run: () => app.reset() },
    { label: "Save view JSON", run: () => saveAs(`Saved ${spec.slug}-view.json.`, app.json, `${spec.slug}-view.json`, "application/json") },
    { label: "Save Markdown record", run: () => saveAs(`Saved ${spec.slug}-record.md.`, app.markdown, `${spec.slug}-record.md`, "text/markdown") },
    ...(spec.commands ?? []),
  ];

  const buttons: [string, () => void][] = [
    ["reset", commands[0]!.run],
    ["save-json", commands[1]!.run],
    ["save-markdown", commands[2]!.run],
    ["copy-markdown", () => copy("Copied the Markdown record.", app.markdown)],
  ];
  for (const [id, run] of buttons) byId(id)?.addEventListener("click", run);
  bindFile(spec, app, tell);
  return commands;
}

function bindWindow<F extends Fields>(fields: F, app: Core<F>, draw: () => void) {
  let frame = 0;
  addEventListener("resize", () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(draw); });
  addEventListener("popstate", () => app.load(fromHash(fields, location.hash), "none"));
  addEventListener("hashchange", () => app.load(fromHash(fields, location.hash), "none"));
}

function start<F extends Fields, D>(spec: StartSpec<F, D>) {
  const notice = byId("notice");

  const say = (lines: string[]) => { if (notice) notice.textContent = lines.join(" "); };
  let state = defaults(spec.fields);
  let derived = spec.derive(state);
  const undo: UndoBox = { pending: null, state: { kind: "idle" }, timer: undefined };

  function draw() {
    derived = spec.derive(state);
    drawFields(state);
    spec.render(state, derived);
    typesetFormulas(say);
  }
  const app = {
    spec,
    get state() { return { ...state }; },
    get derived() { return derived; },

    set(patch: Record<string, unknown>, mode: "push" | "replace" = "push") {
      const next = normalize(spec.fields, { ...state, ...patch }, state);
      say(next.notices);
      const changed = Object.keys(spec.fields).filter((key) => next.state[key] !== state[key]);
      state = next.state;
      draw();
      if (changed.length) publishUrl(spec.fields, state, mode);
    },
    load(next: Normalized<StateOf<F>>, mode: "push" | "replace" | "none") {
      state = next.state;
      say(next.notices);
      draw();
      if (mode !== "none") publishUrl(spec.fields, state, mode);
    },
    reset() {
      const before = state;
      app.load({ state: defaults(spec.fields), notices: [] }, "push");
      app.undoable("The view is reset to its defaults.", () => app.load({ state: before, notices: [] }, "push"));
    },
    undoable(message: string, run: () => void) {
      offerUndo(undo, message, run);
    },
    json() { return toJson(spec, state); },
    report() { return spec.report(state, derived); },
    markdown() { return renderMarkdown(app.report()); },
  };

  bindFields(spec.fields, app);
  bindUndo(undo);
  spec.bind?.(app);
  palette(bindExports(spec, app));
  anchors();
  registerTools(app);

  bindWindow(spec.fields, app, draw);
  app.load(fromHash(spec.fields, location.hash), "none");
  document.documentElement.dataset.ready = "true";
  return app;
}

function anchors() {
  for (const heading of document.querySelectorAll("main h2[id]")) {
    const a = document.createElement("a");
    a.className = "anchor";
    a.href = `#${heading.id}`;
    a.textContent = "#";
    a.setAttribute("aria-hidden", "true");
    a.tabIndex = -1;
    a.addEventListener("click", (e) => { e.preventDefault(); heading.scrollIntoView({ block: "start" }); });
    heading.prepend(a);
  }
}

function palette(commands: { label: string, run(): void }[]) {
  const dialog = byId("palette"), input = byId("palette-input"), list = byId("palette-list");
  if (!(dialog instanceof HTMLDialogElement) || !(input instanceof HTMLInputElement) || !list) return;
  const matches = () => commands.filter((c) => c.label.toLowerCase().includes(input.value.trim().toLowerCase()));

  const run = (c: { label: string, run(): void }) => { dialog.close(); c.run(); };
  const show = () => {
    list.replaceChildren(...matches().map((c, i) => {
      const li = document.createElement("li");
      const b = document.createElement("button");
      b.type = "button";
      b.className = "button";
      b.textContent = c.label;
      b.setAttribute("role", "option");
      b.setAttribute("aria-selected", String(i === 0));
      b.dataset.active = String(i === 0);
      b.addEventListener("click", () => run(c));
      li.append(b);
      return li;
    }));
  };
  input.addEventListener("input", show);
  input.addEventListener("keydown", ( e: KeyboardEvent) => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    const first = matches()[0];
    if (first) run(first);
  });
  addEventListener("keydown", (e: KeyboardEvent) => {
    if (e.key.toLowerCase() !== "k" || !(e.metaKey || e.ctrlKey)) return;
    e.preventDefault();
    input.value = "";
    show();
    if (!dialog.open) dialog.showModal();
    input.focus();
  });
  byId("open-palette")?.addEventListener("click", () => { input.value = ""; show(); dialog.showModal(); input.focus(); });
}

function registerTools<F extends Fields, D>(app: App<F, D>) {
  const host = (typeof document !== "undefined" ? (document as ModelContextHost).modelContext : undefined) ?? (typeof navigator !== "undefined" ? (navigator as ModelContextHost).modelContext : undefined);
  const mc = host;
  if (!mc || typeof mc.registerTool !== "function") return;

  const out = (value: unknown) => ({ content: [{ type: "text", text: JSON.stringify(value, null, 2) }] });
  const ro = { readOnlyHint: true };
  const none = { type: "object", properties: {}, additionalProperties: false };
  const spec = app.spec;
  const tools: Tool[] = [
    { name: "get_metadata", description: "Return the visual's title, summary, state schema version and the fields of its state with their types, bounds and defaults.", inputSchema: none, annotations: ro,
      execute: async () => out({ visual: spec.slug, title: spec.title, summary: spec.summary, schemaVersion: spec.schemaVersion, fields: spec.fields }) },
    { name: "get_state", description: "Return the current view: its semantic state, what the page derives from it, the JSON a reader can save, and the URL that restores it.", inputSchema: none, annotations: ro,
      execute: async () => out({ state: app.state, derived: app.derived, json: JSON.parse(app.json()), url: location.href }) },
    { name: "get_markdown", description: "Return the Markdown record of the current view: its frames, in order.", inputSchema: none, annotations: ro,
      execute: async () => out({ markdown: app.markdown() }) },
    ...(spec.tools ?? []),
  ];
  for (const tool of tools) mc.registerTool(tool);
}

export { count, defaults, coerce, normalize, toHash, fromHash, toJson, fromJson, renderMarkdown as markdown, start };

export type App<F extends Fields, D> = ReturnType<typeof start<F, D>>;

interface MathJaxApi {
  typesetPromise?(nodes: Element[]): Promise<void>;
  typesetClear?(nodes: Element[]): void;
}

interface ModelContextHost {
  modelContext?: { registerTool(tool: Tool): void };
}
