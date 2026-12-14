// Interactive scenario diagnostic and 38-episode archival index for "Using Yes Minister to analyse real bureaucracies".
// Loads data/index.json next to the page, syncs filter/symptom state into the URL query string, and keeps CSS in a
// constructed stylesheet that obeys the Kowalski invariants in static/kowalski.css.

interface Mechanism {
  id: string;
  name: string;
  short: string;
  game: string;
  tells: string[];
  counters: string[];
  breaks: string;
}

interface Symptom {
  id: string;
  label: string;
  mechanisms: string[];
  diagnosis: string;
  first_move: string;
  episodes: string[];
}

interface ProvenanceTier {
  id: string;
  label: string;
  desc: string;
}

interface Episode {
  id: string;
  code: string;
  series: string;
  title: string;
  date: string;
  mechanism: string;
  secondary?: string;
  winner: "humphrey" | "hacker" | "joint" | "split" | "draw";
  winner_label: string;
  move: string;
  counter: string;
  incident: string;
  tier: string;
}

interface Dataset {
  mechanisms: Mechanism[];
  symptoms: Symptom[];
  provenance_tiers: ProvenanceTier[];
  episodes: Episode[];
}

const RULES = `
.bur { display: flex; flex-direction: column; gap: 16px; }
.bur [hidden] { display: none !important; }
.bur-tabs { display: flex; flex-wrap: wrap; gap: 8px; border-bottom: 1px solid var(--line); padding-bottom: 12px; }
.bur-note { font-size: var(--small); color: var(--muted); margin: 0; line-height: var(--leading); }
.bur-sym-grid { display: grid; grid-template-columns: 1fr; gap: 8px; }
.bur-sym { text-align: left; white-space: normal; line-height: 1.4; padding: 10px 12px; display: flex; align-items: flex-start; gap: 10px; }
.bur-sym-box { flex: none; width: 16px; height: 16px; margin-top: 2px; border-radius: 4px; border: 1px solid var(--gray7); background: var(--card); display: inline-flex; align-items: center; justify-content: center; font-size: 11px; color: var(--ink); }
.bur-sym[data-active=true] .bur-sym-box { background: var(--ink); border-color: var(--ink); color: var(--card); }
.bur-actions { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
.bur-panel { display: flex; flex-direction: column; gap: 14px; padding: 16px; background: var(--chip); border-radius: var(--radius); box-shadow: inset 0 0 0 1px var(--line); }
.bur-panel h3 { font-size: var(--text); font-weight: 550; margin: 0; }
.bur-panel p { font-size: var(--small); line-height: var(--leading); margin: 0; }
.bur-panel ul { margin: 4px 0 0; padding-left: 1.2em; font-size: var(--small); line-height: var(--leading); }
.bur-card { padding: 12px 14px; background: var(--card); border-radius: var(--radius); box-shadow: inset 0 0 0 1px var(--card-edge); display: flex; flex-direction: column; gap: 6px; }
.bur-card-head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 8px; }
.bur-card-title { font-weight: 550; font-size: var(--small); }
.bur-badges { display: flex; flex-wrap: wrap; gap: 6px; font-size: 0.75rem; }
.bur-badge { padding: 2px 7px; border-radius: 999px; background: var(--gray2); border: 1px solid var(--gray4); color: var(--ink); white-space: nowrap; }
.bur-badge-win-hacker { border-color: var(--blue); color: var(--blue); }
.bur-badge-win-joint, .bur-badge-win-split { border-color: var(--violet); color: var(--violet); }
.bur-badge-tier { font-family: var(--mono); }
.bur-tools { display: flex; flex-wrap: wrap; gap: 8px; }
.bur-tools input[type=search] { flex: 1 1 100%; min-width: 0; min-height: var(--tap); padding: 8px 10px; font: inherit; font-size: var(--text); border: 1px solid var(--gray4); border-radius: var(--radius); background: var(--gray1); color: var(--ink); }
.bur-tools select { flex: 1 1 150px; min-width: 0; max-width: 100%; min-height: var(--tap); }
.bur-subhead { font-size: var(--small); font-weight: 550; margin: 4px 0 0; }
.bur-ep-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
.bur-count { font-size: var(--small); color: var(--muted); margin: 0; }
.bur-list { list-style: none; padding: 0; margin: 0; border-top: 1px solid var(--line); }
.bur-list > li { border-bottom: 1px solid var(--line); }
.bur-list summary { list-style: none; cursor: pointer; padding: 10px 0; display: flex; flex-direction: column; gap: 4px; }
.bur-list summary::-webkit-details-marker { display: none; }
.bur-ep-top { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 8px; }
.bur-ep-title { font-weight: 550; font-size: var(--small); }
.bur-ep-meta { font-size: 0.75rem; color: var(--muted); font-variant-numeric: tabular-nums; }
.bur-ep-body { padding: 4px 0 14px; display: flex; flex-direction: column; gap: 8px; font-size: var(--small); line-height: var(--leading); }
.bur-ep-body p { margin: 0; }
.bur-status { font-size: 0.75rem; color: var(--muted); }
`;

let stylesInstalled = false;

function installStyles(): void {
  if (stylesInstalled) return;
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(RULES);
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
  stylesInstalled = true;
}

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className = "",
  text = "",
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className !== "") node.className = className;
  if (text !== "") node.textContent = text;
  return node;
}

function option(value: string, label: string): HTMLOptionElement {
  const node = el("option", "", label);
  node.value = value;
  return node;
}

function clean(text: string): string {
  return text.toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "").replace(/['’]/g, "").replace(/\s+/g, " ");
}

function badge(text: string, extraClass = ""): HTMLSpanElement {
  return el("span", extraClass === "" ? "bur-badge" : `bur-badge ${extraClass}`, text);
}

function labeledParagraph(label: string, text: string): HTMLParagraphElement {
  const p = el("p");
  const strong = el("strong", "", `${label}: `);
  p.append(strong, text);
  return p;
}

async function wire(figure: HTMLElement): Promise<void> {
  const root = figure.querySelector<HTMLElement>(".bur");
  const dataBase = figure.dataset.data;
  if (!root || !dataBase) return;
  installStyles();

  let data: Dataset;
  try {
    const res = await fetch(`${dataBase}index.json`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    data = (await res.json()) as Dataset;
  } catch {
    root.textContent = "";
    root.append(el("p", "bur-note", "Could not load the diagnostic dataset. All mechanisms and all 38 episodes appear in full in the text below."));
    return;
  }

  const mechById = new Map(data.mechanisms.map((m) => [m.id, m]));
  const epById = new Map(data.episodes.map((e) => [e.id, e]));
  const tierById = new Map(data.provenance_tiers.map((t) => [t.id, t]));

  const params = new URLSearchParams(location.search);
  let activeTab: "diagnose" | "episodes" = params.get("tab") === "episodes" ? "episodes" : "diagnose";
  const selectedSyms = new Set<string>(
    (params.get("sym") ?? "").split(",").filter((id) => data.symptoms.some((s) => s.id === id)),
  );
  if (selectedSyms.size === 0 && activeTab === "diagnose" && data.symptoms[0]) {
    selectedSyms.add(data.symptoms[0].id);
  }

  let q = params.get("q") ?? "";
  let fSeries = params.get("series") ?? "";
  let fMech = params.get("mech") ?? "";
  let fWinner = params.get("winner") ?? "";
  let fTier = params.get("tier") ?? "";

  function syncUrl(): void {
    const next = new URLSearchParams(location.search);
    if (activeTab === "episodes") next.set("tab", "episodes");
    else next.delete("tab");
    if (selectedSyms.size > 0 && activeTab === "diagnose") next.set("sym", [...selectedSyms].join(","));
    else next.delete("sym");
    if (q.trim() !== "") next.set("q", q.trim());
    else next.delete("q");
    if (fSeries !== "") next.set("series", fSeries);
    else next.delete("series");
    if (fMech !== "") next.set("mech", fMech);
    else next.delete("mech");
    if (fWinner !== "") next.set("winner", fWinner);
    else next.delete("winner");
    if (fTier !== "") next.set("tier", fTier);
    else next.delete("tier");
    const qs = next.toString();
    const target = `${location.pathname}${qs === "" ? "" : `?${qs}`}${location.hash}`;
    history.replaceState(null, "", target);
  }

  root.textContent = "";

  // Tabs
  const tabs = el("div", "bur-tabs");
  tabs.setAttribute("role", "tablist");
  tabs.setAttribute("aria-label", "Tool view");

  const tabDiag = el("button", "button", "1. Diagnose a live situation");
  tabDiag.type = "button";
  tabDiag.setAttribute("role", "tab");

  const tabEps = el("button", "button", `2. All ${data.episodes.length} episodes`);
  tabEps.type = "button";
  tabEps.setAttribute("role", "tab");

  tabs.append(tabDiag, tabEps);

  // Panel 1: Live symptom diagnostic
  const diagPane = el("div", "bur");
  diagPane.append(
    el(
      "p",
      "bur-note",
      "Select one or more observable tells from a live meeting, memo, or review. The panel ranks the underlying mechanisms, first counter-moves, backfire checks, and matching episodes.",
    ),
  );

  const symGrid = el("div", "bur-sym-grid");
  const symButtons = new Map<string, HTMLButtonElement>();
  for (const sym of data.symptoms) {
    const btn = el("button", "button bur-sym");
    btn.type = "button";
    const box = el("span", "bur-sym-box", "");
    box.setAttribute("aria-hidden", "true");
    const label = el("span", "", sym.label);
    btn.append(box, label);
    btn.addEventListener("click", () => {
      if (selectedSyms.has(sym.id)) selectedSyms.delete(sym.id);
      else selectedSyms.add(sym.id);
      renderDiag();
      syncUrl();
    });
    symButtons.set(sym.id, btn);
    symGrid.append(btn);
  }

  const diagActions = el("div", "bur-actions");
  const diagCount = el("span", "bur-count");
  const diagBtnGroup = el("div", "bur-badges");
  const copyBriefBtn = el("button", "button", "Copy scenario brief (Markdown)");
  copyBriefBtn.type = "button";
  const clearSymBtn = el("button", "button", "Clear selection");
  clearSymBtn.type = "button";
  const copyStatus = el("span", "bur-status");
  copyStatus.setAttribute("role", "status");
  diagBtnGroup.append(copyBriefBtn, clearSymBtn);
  diagActions.append(diagCount, diagBtnGroup);

  const diagResult = el("div", "bur-panel");

  clearSymBtn.addEventListener("click", () => {
    selectedSyms.clear();
    copyStatus.textContent = "";
    renderDiag();
    syncUrl();
  });

  function buildBriefMarkdown(): string {
    const chosen = data.symptoms.filter((s) => selectedSyms.has(s.id));
    if (chosen.length === 0) return "";
    const scores = new Map<string, number>();
    const matchedEps = new Set<string>();
    for (const s of chosen) {
      for (const m of s.mechanisms) scores.set(m, (scores.get(m) ?? 0) + 1);
      for (const e of s.episodes) matchedEps.add(e);
    }
    const rankedMechs = [...scores.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([id]) => mechById.get(id))
      .filter((m): m is Mechanism => m !== undefined);

    const lines: string[] = [
      "## Bureaucratic Scenario Brief",
      "",
      "### Observed tells",
      ...chosen.map((s) => `- ${s.label} — *${s.diagnosis}* First move: ${s.first_move}`),
      "",
      "### Matching mechanisms & counter-moves",
    ];
    for (const m of rankedMechs) {
      lines.push(`- **${m.name}**: ${m.game}`);
      lines.push(`  - Counter-moves: ${m.counters.join(" | ")}`);
      lines.push(`  - Where it fails / backfire check: ${m.breaks}`);
    }
    lines.push("", "### Reference episodes & Whitehall precedents");
    for (const epId of matchedEps) {
      const ep = epById.get(epId);
      if (!ep) continue;
      lines.push(`- **${ep.code}: ${ep.title}** (${ep.date}, outcome: ${ep.winner_label}, ${ep.tier}): ${ep.incident}`);
    }
    return lines.join("\n");
  }

  copyBriefBtn.addEventListener("click", async () => {
    const md = buildBriefMarkdown();
    if (md === "") return;
    try {
      await navigator.clipboard.writeText(md);
      copyStatus.textContent = "Copied Markdown brief.";
    } catch {
      copyStatus.textContent = "Clipboard unavailable in this browser.";
    }
  });

  function renderDiag(): void {
    for (const sym of data.symptoms) {
      const btn = symButtons.get(sym.id);
      if (!btn) continue;
      const active = selectedSyms.has(sym.id);
      btn.dataset.active = active ? "true" : "false";
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      const box = btn.querySelector(".bur-sym-box");
      if (box) box.textContent = active ? "✓" : "";
    }

    const chosen = data.symptoms.filter((s) => selectedSyms.has(s.id));
    diagCount.textContent =
      chosen.length === 0
        ? "No tells selected"
        : `${chosen.length} tell${chosen.length === 1 ? "" : "s"} selected`;
    copyBriefBtn.disabled = chosen.length === 0;
    clearSymBtn.disabled = chosen.length === 0;

    diagResult.textContent = "";
    if (chosen.length === 0) {
      diagResult.append(el("p", "", "Select at least one observable tell above to generate a diagnosis, counter-moves, and matching episodes."));
      return;
    }

    const mechScores = new Map<string, number>();
    const epScores = new Map<string, number>();
    for (const sym of chosen) {
      sym.mechanisms.forEach((mId, idx) => {
        mechScores.set(mId, (mechScores.get(mId) ?? 0) + (idx === 0 ? 2 : 1));
      });
      for (const epId of sym.episodes) epScores.set(epId, (epScores.get(epId) ?? 0) + 1);
    }

    const rankedMechs = [...mechScores.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([id, score]) => ({ mech: mechById.get(id), score }))
      .filter((x): x is { mech: Mechanism; score: number } => x.mech !== undefined);

    const rankedEps = [...epScores.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([id]) => epById.get(id))
      .filter((e): e is Episode => e !== undefined)
      .slice(0, 6);

    diagResult.append(el("h3", "", "Immediate diagnosis & first moves"));
    for (const sym of chosen) {
      const card = el("div", "bur-card");
      card.append(
        el("span", "bur-card-title", sym.label),
        labeledParagraph("Diagnosis", sym.diagnosis),
        labeledParagraph("First move", sym.first_move),
      );
      diagResult.append(card);
    }

    diagResult.append(el("h3", "", "Underlying mechanisms ranked by overlap"));
    for (const { mech } of rankedMechs) {
      const card = el("div", "bur-card");
      const head = el("div", "bur-card-head");
      head.append(el("span", "bur-card-title", mech.name));
      const filterBtn = el("button", "button", "Show matching episodes");
      filterBtn.type = "button";
      filterBtn.addEventListener("click", () => {
        activeTab = "episodes";
        fMech = mech.id;
        fSeries = "";
        fWinner = "";
        fTier = "";
        q = "";
        syncControls();
        renderTabs();
        renderEpisodes();
        syncUrl();
      });
      head.append(filterBtn);
      card.append(head, labeledParagraph("Game", mech.game));
      const ul = el("ul");
      for (const c of mech.counters) ul.append(el("li", "", c));
      card.append(el("p", "bur-subhead", "Counter-moves"), ul, labeledParagraph("Where it fails / backfire check", mech.breaks));
      diagResult.append(card);
    }

    if (rankedEps.length > 0) {
      diagResult.append(el("h3", "", "Closest reference episodes & real precedents"));
      for (const ep of rankedEps) {
        const card = el("div", "bur-card");
        const head = el("div", "bur-card-head");
        head.append(el("span", "bur-card-title", `${ep.code}: ${ep.title} (${ep.date})`));
        const actions = el("div", "bur-ep-actions");
        actions.append(
          badge(ep.winner_label, ep.winner === "hacker" ? "bur-badge-win-hacker" : ep.winner === "joint" || ep.winner === "split" ? `bur-badge-win-${ep.winner}` : ""),
          badge(ep.tier, "bur-badge-tier"),
        );
        const inspectBtn = el("button", "button", "Inspect");
        inspectBtn.type = "button";
        inspectBtn.addEventListener("click", () => {
          activeTab = "episodes";
          q = ep.title;
          fSeries = "";
          fMech = "";
          fWinner = "";
          fTier = "";
          syncControls();
          renderTabs();
          renderEpisodes(ep.id);
          syncUrl();
        });
        actions.append(inspectBtn);
        head.append(actions);
        card.append(head, labeledParagraph("Outcome & counter", ep.counter), labeledParagraph("Real-world record", ep.incident));
        diagResult.append(card);
      }
    }
  }

  diagPane.append(symGrid, diagActions, copyStatus, diagResult);

  // Panel 2: All 38 episodes searchable/filterable index
  const epsPane = el("div", "bur");
  const tools = el("div", "bur-tools");

  const searchInput = el("input");
  searchInput.type = "search";
  searchInput.placeholder = "Search all 38 episodes, tactics, or real-world incidents (e.g. Crossman, Westland, voucher, key)…";
  searchInput.setAttribute("aria-label", "Search episodes and real-world incidents");

  const seriesSel = el("select");
  seriesSel.setAttribute("aria-label", "Filter by series");
  seriesSel.append(option("", "All series (38)"));
  for (const s of ["YM S1", "YM S2", "YM S3", "Special", "YPM S1", "YPM S2"]) {
    const n = data.episodes.filter((e) => e.series === s).length;
    seriesSel.append(option(s, `${s} (${n})`));
  }

  const mechSel = el("select");
  mechSel.setAttribute("aria-label", "Filter by primary mechanism");
  mechSel.append(option("", "All 7 mechanisms"));
  for (const m of data.mechanisms) {
    const n = data.episodes.filter((e) => e.mechanism === m.id || e.secondary === m.id).length;
    mechSel.append(option(m.id, `${m.name} (${n})`));
  }

  const winnerSel = el("select");
  winnerSel.setAttribute("aria-label", "Filter by episode outcome");
  winnerSel.append(
    option("", "All outcomes"),
    option("humphrey", "Sir Humphrey wins cleanly (25)"),
    option("not-humphrey", "Principal wins / joint / split / draw (13)"),
    option("hacker", "Hacker wins (6)"),
    option("joint", "Joint win (4)"),
    option("split", "Split outcome (2)"),
    option("draw", "Draw (1)"),
  );

  const tierSel = el("select");
  tierSel.setAttribute("aria-label", "Filter by historical provenance tier");
  tierSel.append(option("", "All provenance tiers"));
  for (const t of data.provenance_tiers) {
    const n = data.episodes.filter((e) => e.tier === t.id).length;
    tierSel.append(option(t.id, `${t.id}: ${t.label} (${n})`));
  }

  const resetBtn = el("button", "button", "Reset");
  resetBtn.type = "button";

  tools.append(searchInput, seriesSel, mechSel, winnerSel, tierSel, resetBtn);

  const epCount = el("p", "bur-count");
  const epList = el("ul", "bur-list");

  const indexed = data.episodes.map((ep) => {
    const mechName = mechById.get(ep.mechanism)?.name ?? ep.mechanism;
    const secName = ep.secondary ? mechById.get(ep.secondary)?.name ?? ep.secondary : "";
    const tierLabel = tierById.get(ep.tier)?.label ?? ep.tier;
    const hay = clean([ep.code, ep.series, ep.title, ep.date, mechName, secName, ep.winner_label, ep.move, ep.counter, ep.incident, ep.tier, tierLabel].join(" "));
    return { ep, mechName, secName, tierLabel, hay };
  });

  function syncControls(): void {
    searchInput.value = q;
    seriesSel.value = fSeries;
    mechSel.value = fMech;
    winnerSel.value = fWinner;
    tierSel.value = fTier;
  }

  function renderEpisodes(openEpisodeId = ""): void {
    const terms = clean(q).trim().split(" ").filter((t) => t !== "");
    const matches = indexed.filter(({ ep, hay }) => {
      if (fSeries !== "" && ep.series !== fSeries) return false;
      if (fMech !== "" && ep.mechanism !== fMech && ep.secondary !== fMech) return false;
      if (fWinner === "not-humphrey" && ep.winner === "humphrey") return false;
      else if (fWinner !== "" && fWinner !== "not-humphrey" && ep.winner !== fWinner) return false;
      if (fTier !== "" && ep.tier !== fTier) return false;
      for (const term of terms) if (!hay.includes(term)) return false;
      return true;
    });

    epCount.textContent = `Showing ${matches.length} of ${data.episodes.length} episodes. Open any row for move, counter-move, and graded historical record.`;
    epList.textContent = "";

    if (matches.length === 0) {
      const empty = el("li");
      empty.append(el("p", "bur-note", "No episodes match the current filters."));
      epList.append(empty);
      return;
    }

    for (const { ep, mechName, secName, tierLabel } of matches) {
      const li = el("li");
      const details = el("details");
      const summary = el("summary");

      const top = el("div", "bur-ep-top");
      top.append(
        el("span", "bur-ep-title", `${ep.code} · ${ep.title}`),
        el("span", "bur-ep-meta", ep.date),
      );

      const badges = el("div", "bur-badges");
      badges.append(
        badge(mechName),
        badge(
          ep.winner_label,
          ep.winner === "hacker"
            ? "bur-badge-win-hacker"
            : ep.winner === "joint" || ep.winner === "split"
              ? `bur-badge-win-${ep.winner}`
              : "",
        ),
        badge(`${ep.tier} · ${tierLabel}`, "bur-badge-tier"),
      );

      summary.append(top, badges);

      const body = el("div", "bur-ep-body");
      body.append(
        labeledParagraph("Mechanism", secName === "" ? mechName : `${mechName} (secondary: ${secName})`),
        labeledParagraph("Bureaucratic move", ep.move),
        labeledParagraph("Counter-move & outcome", `${ep.winner_label}. ${ep.counter}`),
        labeledParagraph(`Real-world record (${ep.tier} — ${tierLabel})`, ep.incident),
      );

      details.append(summary, body);
      if (ep.id === openEpisodeId) details.open = true;
      li.append(details);
      epList.append(li);
    }
  }

  searchInput.addEventListener("input", () => {
    q = searchInput.value;
    renderEpisodes();
    syncUrl();
  });
  seriesSel.addEventListener("change", () => {
    fSeries = seriesSel.value;
    renderEpisodes();
    syncUrl();
  });
  mechSel.addEventListener("change", () => {
    fMech = mechSel.value;
    renderEpisodes();
    syncUrl();
  });
  winnerSel.addEventListener("change", () => {
    fWinner = winnerSel.value;
    renderEpisodes();
    syncUrl();
  });
  tierSel.addEventListener("change", () => {
    fTier = tierSel.value;
    renderEpisodes();
    syncUrl();
  });
  resetBtn.addEventListener("click", () => {
    q = "";
    fSeries = "";
    fMech = "";
    fWinner = "";
    fTier = "";
    syncControls();
    renderEpisodes();
    syncUrl();
  });

  epsPane.append(tools, epCount, epList);

  function renderTabs(): void {
    const isDiag = activeTab === "diagnose";
    tabDiag.dataset.active = isDiag ? "true" : "false";
    tabDiag.setAttribute("aria-selected", isDiag ? "true" : "false");
    tabEps.dataset.active = !isDiag ? "true" : "false";
    tabEps.setAttribute("aria-selected", !isDiag ? "true" : "false");
    diagPane.hidden = !isDiag;
    epsPane.hidden = isDiag;
  }

  tabDiag.addEventListener("click", () => {
    activeTab = "diagnose";
    renderTabs();
    syncUrl();
  });
  tabEps.addEventListener("click", () => {
    activeTab = "episodes";
    renderTabs();
    syncUrl();
  });

  root.append(tabs, diagPane, epsPane);
  syncControls();
  renderTabs();
  renderDiag();
  renderEpisodes();
}

for (const figure of document.querySelectorAll<HTMLElement>("figure[data-kind=bureaucracy]")) {
  void wire(figure);
}
