const BASE = "/singapore-errands/";
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const safe = u => /^https?:\/\//.test(u || "") ? esc(u) : "";
const host = u => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return "source"; } };
const num = n => n.toLocaleString("en-SG");
const state = { town: null, cat: null, q: "", view: "list", open: null, pin: null, here: null, say: "", all: false };
const LATITUDE = Math.cos(1.354 * Math.PI / 180);
const JOIN_PX = 30;
const TOP = 12;
let INDEX = null;
const TOWNS = {};   // slug -> { shops, lists, away, byId }
const GEOS = {};    // slug -> decoded map background
let loading = "";

const svcOf = id => INDEX.services.find(c => c.id === id);
const townOf = slug => INDEX.towns.find(t => t.slug === slug);
const data = () => TOWNS[state.town];

async function getJson(path) {
  const r = await fetch(BASE + path);
  if (!r.ok) throw new Error(path + " " + r.status);
  return r.json();
}
async function loadTown(slug) {
  if (TOWNS[slug]) return TOWNS[slug];
  const d = await getJson("data/" + slug + ".json");
  d.byId = new Map(d.shops.map(s => [s.id, s]));
  for (const s of d.shops) s.hay = [s.n, s.a, s.g].join(" ").toLowerCase();
  return TOWNS[slug] = d;
}
function unpack(flat) {
  const out = []; let x = 0, y = 0;
  for (let i = 0; i < flat.length; i += 2) { x += flat[i]; y += flat[i + 1]; out.push([x / 1e4, y / 1e4]); }
  return out;
}
async function loadGeo(slug) {
  if (GEOS[slug]) return GEOS[slug];
  const g = await getJson("geo/" + slug + ".json");
  return GEOS[slug] = { boundary: g.boundary.map(unpack), roads: g.roads.map(c => c.map(unpack)), rail: g.rail.map(unpack), parks: g.parks.map(unpack), stations: g.stations, malls: g.malls };
}

function metres(s) {
  if (!state.here) return null;
  return Math.hypot((s.x - state.here[1]) * LATITUDE * 111320, (s.y - state.here[0]) * 110574);
}
function far(s) { const m = metres(s); return m == null ? "" : (m < 1000 ? Math.round(m / 10) * 10 + " m" : (m / 1000).toFixed(1) + " km") + " · "; }
function score(s) { return s.r != null ? `${s.r.toFixed(1)} (${num(s.c)})` : "No rating"; }
function mapUrl(s) { return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(s.n + " " + s.a) + (s.pid ? "&query_place_id=" + encodeURIComponent(s.pid) : ""); }
function tel(p) { const d = p.replace(/\D/g, ""); return "tel:" + (d.length === 8 ? "+65" + d : d); }
function words() { return state.q.toLowerCase().split(/\s+/).filter(Boolean); }

// The shops of one service in the open town, in rank order (or nearest first), then the nearest ones in other towns.
function listFor(cat) {
  const d = data(); const w = words();
  const hit = s => w.every(x => s.hay.includes(x) || cat.hay.includes(x));
  let local = (d.lists[cat.id] || []).map(id => d.byId.get(id)).filter(hit);
  let away = (d.away[cat.id] || []).map(id => d.byId.get(id)).filter(hit);
  if (state.here) { local = [...local].sort((a, b) => metres(a) - metres(b)); away = [...away].sort((a, b) => metres(a) - metres(b)); }
  return { local, away };
}
function groups() {
  const cats = state.cat ? [svcOf(state.cat)] : INDEX.services;
  return cats.map(c => ({ c, ...listFor(c) })).filter(g => g.local.length || g.away.length);
}

function remarks(s, cat, limit) {
  const list = (s.sv[cat] || []).map(i => s.rem[i]);
  if (s.t) list.unshift(["i", "In " + s.t + ", outside this town."]);
  const shown = limit ? list.slice(0, limit) : list;
  return shown.length ? `<ul class="rem">${shown.map(r => `<li class="${r[0]}">${esc(r[1])}</li>`).join("")}</ul>` : "";
}
function panel(s, cat) {
  const facts = [["Hours", s.h || "Not on Google"], ["Listed as", s.g], ["Town", s.t || townOf(state.town).name]].filter(f => f[1]).map(f => `<dt>${f[0]}</dt><dd>${esc(f[1])}</dd>`).join("");
  return `<div class="panel"><dl>${facts}</dl><p class="muted"><a href="${mapUrl(s)}" target="_blank" rel="noopener">Reviews and photos on Google Maps ↗</a></p></div>`;
}
function shopRow(s, cat, key) {
  const open = state.open === key;
  const call = s.p ? `<a class="button" href="${tel(s.p)}">Call ${esc(s.p)}</a>` : `<span class="none-call">No number on Google</span>`;
  return `<li class="shop"><button class="row" type="button" data-id="${key}" aria-expanded="${open}"><span>${esc(s.n)}</span><span class="score">${score(s)}</span><span class="where">${esc(far(s) + (s.a || "No address on Google"))}</span></button>${remarks(s, cat, open ? 0 : 2)}<div class="acts">${call}<a class="button" href="${mapUrl(s)}" target="_blank" rel="noopener">Map ↗</a></div>${open ? panel(s, cat) : ""}</li>`;
}
function advice(c) {
  if (!c.advice.length) return "";
  const items = c.advice.map(a => `<li>${esc(a[0])}${safe(a[1]) ? ` <a href="${safe(a[1])}" target="_blank" rel="noopener">${esc(host(a[1]))} ↗</a>` : ""}</li>`).join("");
  return `<div class="advice"><h3>Before you pay</h3><ul>${items}</ul></div>`;
}
function townList() {
  const w = words();
  const towns = INDEX.towns.filter(t => w.every(x => (t.name + " " + t.areas.join(" ")).toLowerCase().includes(x)));
  if (!towns.length) return `<p class="none">No town matches this search. Try fewer letters.</p>`;
  return `<section><h2>Towns <span>${towns.length}</span></h2><ul class="list">${towns.map(t => `<li><button class="row" type="button" data-town="${t.slug}"><span>${esc(t.name)}</span><span class="count">${num(t.shops)}</span>${t.areas.length ? `<span class="where">${esc(t.areas.join(", "))}</span>` : ""}</button></li>`).join("")}</ul></section>`;
}
function serviceList() {
  const d = data();
  const rows = INDEX.services.map(c => { const n = (d.lists[c.id] || []).length, a = (d.away[c.id] || []).length; return n || a ? `<li><button class="row" type="button" data-cat="${c.id}"><span>${esc(c.label)}</span><span class="count">${n || "nearby"}</span></button></li>` : ""; }).join("");
  const old = state.town === "tampines" ? `<p class="hint">Prices for some Tampines shops are in the <a href="/tampines-errands/">Tampines errands guide</a>.</p>` : "";
  return `<section><ul class="list">${rows}</ul>${old}</section>`;
}
function renderList(gs) {
  if (!state.cat && !state.q) return serviceList();
  if (!gs.length) return state.cat && !state.q ? `<section><h2>${esc(svcOf(state.cat).label)} <span>0</span></h2><p class="none">No shop found in this town or near it.</p></section>` : `<p class="none">No shop matches this search. Try fewer words.</p>`;
  return gs.map(({ c, local, away }) => {
    const single = !!state.cat;
    const cut = single && !state.all && !state.here ? local.slice(0, TOP) : single ? local : local.slice(0, 5);
    const more = cut.length < local.length ? (single ? `<button class="button more" type="button" id="all">Show all ${num(local.length)}</button>` : `<button class="button more" type="button" data-cat="${c.id}">All ${num(local.length)} in ${esc(c.label.toLowerCase())}</button>`) : "";
    const sort = single && local.length ? `<p class="sort">${state.here ? "Nearest first." : "Best score first. A shop with few reviews counts for less, and a shop with a Check remark comes last."}${c.callout ? " This trade comes to you, so the town matters less." : ""}</p>` : "";
    const awayBlock = away.length ? `<h2>Nearest in other towns <span>${away.length}</span></h2><ul class="list">${away.map(s => shopRow(s, c.id, c.id + ":" + s.id)).join("")}</ul>` : "";
    const none = !local.length ? `<p class="none">No shop found in this town.</p>` : "";
    return `<section><h2>${esc(c.label)} <span>${num(local.length)}</span></h2>${single ? advice(c) : ""}${sort}${none}<ul class="list">${cut.map(s => shopRow(s, c.id, c.id + ":" + s.id)).join("")}</ul>${more}${awayBlock ? `</section><section>${awayBlock}` : ""}</section>`;
  }).join("");
}

function line(pts, p) { return pts.map((q, i) => { const [x, y] = p(q[0], q[1]); return (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1); }).join(""); }
function renderMap(gs) {
  const GEO = GEOS[state.town];
  if (!GEO) return `<p class="none">Loading the map…</p>`;
  const seen = new Map();
  for (const g of gs) for (const s of g.local) if (!seen.has(s.id)) seen.set(s.id, { s, cat: g.c.id });
  const shops = [...seen.values()];
  if (!shops.length) return `<p class="none">No shop to show on the map.</p>`;
  const width = Math.max(320, Math.min(692, $("out").clientWidth + 32));
  const pad = 0.0025;
  let w = Math.min(...shops.map(v => v.s.x)) - pad, e = Math.max(...shops.map(v => v.s.x)) + pad;
  let s0 = Math.min(...shops.map(v => v.s.y)) - pad, n = Math.max(...shops.map(v => v.s.y)) + pad;
  { const wide = (e - w) * LATITUDE, tall = n - s0;
    if (tall < wide * 0.9) { const g = (wide * 0.9 - tall) / 2; s0 -= g; n += g; }
    if (wide < tall * 0.8) { const g = (tall * 0.8 - wide) / 2 / LATITUDE; w -= g; e += g; } }
  const unit = width / ((e - w) * LATITUDE), height = Math.ceil((n - s0) * unit);
  const p = (lon, lat) => [(lon - w) * LATITUDE * unit, height - (lat - s0) * unit];
  const pins = [];
  for (const v of shops) {
    const [x, y] = p(v.s.x, v.s.y);
    const near = pins.find(m => (m.x - x) ** 2 + (m.y - y) ** 2 < JOIN_PX * JOIN_PX);
    if (near) { near.x = (near.x * near.list.length + x) / (near.list.length + 1); near.y = (near.y * near.list.length + y) / (near.list.length + 1); near.list.push(v); }
    else pins.push({ x, y, list: [v] });
  }
  state.pins = pins;
  const parks = GEO.parks.map(l => `<path d="${line(l, p)}Z" fill="#eef3ea"/>`).join("");
  const roads = GEO.roads.map((c, i) => c.map(l => `<path d="${line(l, p)}" fill="none" stroke="#e4e3df" stroke-width="${i === 0 ? 3 : 1.5}"/>`).join("")).join("");
  const rail = GEO.rail.map(l => `<path d="${line(l, p)}" fill="none" stroke="#b7b5ae" stroke-width="2" stroke-dasharray="6 4"/>`).join("");
  const edge = GEO.boundary.map(l => `<path d="${line(l, p)}Z" fill="none" stroke="#c9c8c2" stroke-width="1" stroke-dasharray="3 3"/>`).join("");
  const taken = [];
  const labels = [...GEO.stations.map(q => [q[0] + " MRT", q[1], q[2]]), ...GEO.malls].map(([t, lon, lat]) => {
    const [x, y0] = p(lon, lat); const y = y0 - 16, wide = t.length * 6;
    if (x < 8 || x + wide > width - 8 || y < 12 || y > height - 8) return "";
    if (taken.some(b => x < b[0] + b[2] + 6 && b[0] < x + wide + 6 && Math.abs(y - b[1]) < 16)) return "";
    if (pins.some(m => m.x > x - 16 && m.x < x + wide + 16 && Math.abs(m.y - (y - 4)) < 20)) return "";
    taken.push([x, y, wide]);
    return `<text x="${x.toFixed(0)}" y="${y.toFixed(0)}">${esc(t)}</text>`;
  }).join("");
  const dots = pins.map((m, i) => { const many = m.list.length > 1; const r = many ? (m.list.length > 99 ? 17 : 13) : 7; return `<g class="pin" data-pin="${i}" data-on="${state.pin === i}" role="button" tabindex="0" aria-label="${esc(many ? m.list.length + " shops" : m.list[0].s.n)}"><circle cx="${m.x.toFixed(1)}" cy="${m.y.toFixed(1)}" r="22" fill="transparent"/><circle class="dot" cx="${m.x.toFixed(1)}" cy="${m.y.toFixed(1)}" r="${r}"/>${many ? `<text x="${m.x.toFixed(1)}" y="${m.y.toFixed(1)}">${m.list.length}</text>` : ""}</g>`; }).join("");
  const picked = state.pin != null && pins[state.pin] ? pins[state.pin].list : null;
  const pick = picked ? `<div id="pick"><h2>${picked.length === 1 ? "This shop" : picked.length + " shops here"}</h2><ul class="list">${picked.slice(0, 40).map(v => shopRow(v.s, v.cat, "pin:" + v.s.id)).join("")}</ul>${picked.length > 40 ? `<p class="hint">Showing 40 of ${picked.length}. Pick a service to see fewer shops on the map.</p>` : ""}</div>` : "";
  return `<div class="frame"><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Map of ${shops.length} shops in ${esc(townOf(state.town).name)}">${parks}${roads}${rail}${edge}${dots}${labels}</svg></div><p class="cap">Tap a dot or a number to see the shops there. A pin at a mall marks the mall, not the unit. Map data © OpenStreetMap contributors.</p>${pick}`;
}

function render() {
  if (!INDEX) { $("out").innerHTML = `<p class="none">${esc(loading || "Loading…")}</p>`; return; }
  const town = state.town ? townOf(state.town) : null;
  document.title = town ? `${town.name} errands` : "Singapore errands";
  $("title").textContent = town ? `${town.name} errands` : "Singapore errands";
  $("q").placeholder = town ? "Try heel, hem, photocopy, haircut" : "Find your town";
  $("views").hidden = !town;
  if (!town) {
    $("stats").textContent = `${num(INDEX.stats.shops)} shops in ${INDEX.towns.length} towns. ${num(INDEX.stats.phones)} phone numbers. Checked ${INDEX.checked}.`;
    $("tools").innerHTML = `<button class="button" type="button" id="mine">Find my town</button>` + (state.say ? `<span class="say">${esc(state.say)}</span>` : "");
    $("tools").hidden = false;
    $("out").innerHTML = townList();
    return;
  }
  $("stats").textContent = `${num(town.shops)} shops. ${num(town.phones)} phone numbers. Checked ${INDEX.checked}.`;
  if (!data()) { $("tools").hidden = true; $("out").innerHTML = `<p class="none">${esc(loading || "Loading…")}</p>`; return; }
  const home = !state.cat && !state.q;
  $("v-list").textContent = home ? "Services" : "Shops";
  for (const [id, v] of [["v-list", "list"], ["v-map", "map"]]) $(id).dataset.active = state.view === v;
  const back = `<button class="button" type="button" id="back">${home ? "All towns" : "All services"}</button>`;
  const near = !home || state.view === "map" ? `<button class="button" type="button" id="near" data-active="${!!state.here}">Nearest first</button>` : "";
  $("tools").innerHTML = back + near + (state.say ? `<span class="say">${esc(state.say)}</span>` : "");
  $("tools").hidden = false;
  const gs = groups();
  $("out").innerHTML = state.view === "map" ? renderMap(gs) : renderList(gs);
}

function setHash() {
  const h = state.town ? state.town + (state.cat ? "/" + state.cat : "") : "";
  try { if (h) location.hash = h; else history.pushState(null, "", location.pathname); } catch {}
}
async function go(town, cat, push) {
  state.town = town && townOf(town) ? town : null;
  state.cat = state.town && cat && svcOf(cat) ? cat : null;
  state.open = null; state.pin = null; state.say = ""; state.all = false;
  if (!state.town) { state.view = "list"; state.here = null; }
  if (push) setHash();
  render(); window.scrollTo(0, 0);
  if (state.town && !data()) {
    const want = state.town;
    try { await loadTown(want); } catch { loading = "This town did not load. Check the connection and try again."; }
    if (state.town === want) render();
  }
  if (state.town && state.view === "map") showMap();
}
async function showMap() {
  state.view = "map"; state.pin = null; state.open = null; render();
  const want = state.town;
  if (!GEOS[want]) { try { await loadGeo(want); } catch { return; } if (state.town === want && state.view === "map") render(); }
}
function fromHash(push) {
  const [t, c] = decodeURIComponent(location.hash.slice(1)).split("/");
  return go(t || null, c || null, push);
}
function locate(then) {
  if (!navigator.geolocation) { state.say = "This phone does not share location."; render(); return; }
  state.say = "Finding your location…"; render();
  navigator.geolocation.getCurrentPosition(p => { state.say = ""; then([p.coords.latitude, p.coords.longitude]); }, () => { state.say = "Location is off."; render(); }, { timeout: 8000 });
}

$("q").addEventListener("input", e => { state.q = e.target.value.trim(); state.open = null; state.pin = null; state.all = false; if (state.q && state.cat) { state.cat = null; setHash(); } render(); });
$("v-list").addEventListener("click", () => { state.view = "list"; state.pin = null; state.open = null; render(); });
$("v-map").addEventListener("click", showMap);
document.addEventListener("click", e => {
  if (e.target.closest("#mine")) {
    locate(here => { let best = null, d = 1e12; for (const t of INDEX.towns) { const m = Math.hypot((t.c[1] - here[1]) * LATITUDE * 111320, (t.c[0] - here[0]) * 110574); if (m < d) { d = m; best = t; } } $("q").value = ""; state.q = ""; go(best.slug, null, true); });
    return;
  }
  if (e.target.closest("#back")) { const home = !state.cat && !state.q; $("q").value = ""; state.q = ""; state.view = "list"; go(home ? null : state.town, null, true); return; }
  if (e.target.closest("#near")) { if (state.here) { state.here = null; state.say = ""; render(); } else locate(here => { state.here = here; render(); }); return; }
  if (e.target.closest("#all")) { state.all = true; render(); return; }
  const town = e.target.closest("[data-town]"); if (town) { $("q").value = ""; state.q = ""; go(town.dataset.town, null, true); return; }
  const cat = e.target.closest("[data-cat]"); if (cat) { $("q").value = ""; state.q = ""; state.view = "list"; go(state.town, cat.dataset.cat, true); return; }
  const pin = e.target.closest("[data-pin]");
  if (pin) { state.pin = +pin.dataset.pin; state.open = null; render(); $("pick")?.scrollIntoView({ block: "nearest" }); return; }
  const row = e.target.closest(".row[data-id]");
  if (row) { const k = row.dataset.id; state.open = state.open === k ? null : k; render(); document.querySelector(`[data-id="${k}"]`)?.focus({ preventScroll: true }); }
});
document.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.closest("[data-pin]")) { e.preventDefault(); e.target.closest("[data-pin]").dispatchEvent(new MouseEvent("click", { bubbles: true })); } });
window.addEventListener("hashchange", () => { const [t, c] = decodeURIComponent(location.hash.slice(1)).split("/"); if ((t || null) !== state.town || (c || null) !== state.cat) fromHash(false); });
let timer; window.addEventListener("resize", () => { clearTimeout(timer); timer = setTimeout(() => { if (state.view === "map") render(); }, 150); });

function foot() {
  const s = INDEX.stats;
  return `<h2>How this guide was made</h2>
<p>Shops, scores, phone numbers and hours come from Google Maps on Sunday ${esc(INDEX.checked)}: ${num(s.searches)} searches, for 27 search terms in each of 31 towns and city areas. Hours are for that Sunday. A shop that shows no hours, no phone number and no reviews on Google is left out, and so is a shop that Google marks permanently closed.</p>
<p>A town is a planning area of the Urban Redevelopment Authority. The 11 small areas in the city centre form one town, Central Area. A shop is placed in a town by its map position, not by its name. When a town has fewer than three shops for a service, the list adds the nearest ones in other towns.</p>
<p>Rank uses the score and the review count, so one 5-star review does not beat hundreds of 4.8s. The score is pulled toward the average for that service across Singapore, with the weight of 20 reviews. A shop with a Check remark comes after all shops without one. Tap Nearest first to sort by distance.</p>
<p>A Check remark means one of four things. Google files the shop under another trade. The address is a flat in the HDB block list, not a shop unit. The name reads like an advert. Or Google marks the shop temporarily closed. ${num(s.warned)} of ${num(s.shops)} shops have one. The other remarks tell you about few reviews, low scores, perfect scores, chains and missing phone numbers.</p>
<p>The advice under Before you pay comes from government agencies and the Consumers Association of Singapore where a link follows it. Advice with no link is common sense, not an official rule. Money changers marked Good match the Monetary Authority of Singapore list by name and place. A shop is marked as in the business register when a live business with the same name is registered at the same street or building; ${num(s.registered)} shops match. A shop with no match can still be registered under another name.</p>
<p>The guide shows no review text and no prices. Call before you go. Map background © OpenStreetMap contributors. Town boundaries, HDB blocks, the business register and licensed money changers: data.gov.sg.</p>`;
}

(async () => {
  render();
  try { INDEX = await getJson("data/index.json"); } catch { loading = "The guide did not load. Check the connection and try again."; render(); return; }
  for (const c of INDEX.services) c.hay = [c.label, ...c.words].join(" ").toLowerCase();
  $("foot").innerHTML = foot();
  fromHash(false);
})();
