// Paste this into the Google Maps page in the built-in browser to set up the collection.
// It stores the search loop and the helper snippets in localStorage, and fills the queue with every search.
// research/errands/README.md describes the steps and the traps.

// The search loop. It types each search into the Maps search box, scrolls the result list and stores the cards.
localStorage.ecode = String.raw`(async () => {
  if (window.__run && window.__run.state === 'running') return;
  const KQ = 'eq_a', KR = 'er_a';
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const LIMIT = +(localStorage.elimit || 100);
  const Q = JSON.parse(localStorage[KQ] || '[]');
  const done = JSON.parse(localStorage[KR] || '[]');
  const run = window.__run = { state: 'running', n: 0, left: Q.length, last: '', fails: 0 };
  const box = document.querySelector('input[name=q]');
  const btn = document.querySelector('button[aria-label=Search]');
  if (!box || !btn) { run.state = 'nobox'; return; }
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
  const find = async (want, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { const f = [...document.querySelectorAll('[role=feed]')].find(f => f.getAttribute('aria-label') === want); if (f) return f; if (/\/maps\/place\//.test(location.href) && Date.now() - t0 > 5000) return null; await sleep(400); } return null; };
  const go = async q => { box.focus(); setter.call(box, q); box.dispatchEvent(new Event('input', { bubbles: true })); await sleep(350); btn.click(); };
  let empty = 0;
  while (Q.length && done.length < LIMIT && !window.__stop) {
    const item = Q[0];
    if (!innerWidth) { run.state = 'nosize'; break; }
    if (/\/sorry\//.test(location.href) || /unusual traffic|not a robot/i.test(document.body.innerText.slice(0, 4000))) { run.state = 'blocked'; break; }
    const want = 'Results for ' + item.q;
    await go(item.q);
    let feed = await find(want, 14000);
    if (!feed && !/\/maps\/place\//.test(location.href)) { await go(item.q); feed = await find(want, 14000); }
    const rec = { k: item.k, q: item.q, at: new Date().toISOString(), end: false, cards: [] };
    if (feed) {
      let last = -1, stable = 0; const t1 = Date.now();
      while (Date.now() - t1 < 10000) {
        feed.scrollTop = feed.scrollHeight;
        await sleep(700);
        const n = feed.querySelectorAll('a.hfpxzc').length;
        rec.end = /reached the end of the list/.test(feed.innerText);
        if (rec.end) break;
        if (n === last) { if (++stable >= 4) break; } else { stable = 0; last = n; }
      }
      rec.cards = [...feed.querySelectorAll('a.hfpxzc')].map(a => ({ n: a.getAttribute('aria-label'), h: a.href.replace(/\?.*$/, ''), t: (a.parentElement.innerText || '').slice(0, 500) }));
      empty = 0;
    } else {
      const one = /\/maps\/place\//.test(location.href); run.fails++; item.tries = one ? 3 : (item.tries || 0) + 1;
      if (!one && ++empty >= 4) { localStorage[KQ] = JSON.stringify(Q); run.state = 'stalled'; break; }
      if (item.tries < 3) { Q.push(Q.shift()); localStorage[KQ] = JSON.stringify(Q); await sleep(3000); continue; }
      const main = document.querySelector('[role=main]');
      rec.fail = true;
      rec.page = { url: location.href.slice(0, 600), title: document.title, h1: (document.querySelector('h1') || {}).innerText || '', text: (main ? main.innerText : document.body.innerText).slice(0, 1500) };
    }
    done.push(rec); Q.shift();
    localStorage[KR] = JSON.stringify(done); localStorage[KQ] = JSON.stringify(Q);
    run.n++; run.left = Q.length; run.last = item.k + ':' + rec.cards.length;
    await sleep(1200 + Math.random() * 800);
  }
  if (run.state === 'running') run.state = !Q.length ? 'done' : done.length >= LIMIT ? 'full' : 'paused';
})();`;

// Google Maps draws nothing in a hidden page, so the loop replaces requestAnimationFrame with a timer.
localStorage.eraf = "if (!window.__raf) { window.__raf = window.requestAnimationFrame; let id = 0; const live = new Map(); window.requestAnimationFrame = cb => { const i = ++id; live.set(i, setTimeout(() => { live.delete(i); try { cb(performance.now()); } catch (e) {} }, 16)); return i; }; window.cancelAnimationFrame = i => { clearTimeout(live.get(i)); live.delete(i); }; }";
// Start the loop if it is not running.
localStorage.estart = "eval(localStorage.eraf); window.__stop=false; if(!window.__run||window.__run.state!=='running'){eval(localStorage.ecode)}; JSON.stringify(window.__run)";
// Report the state, the number of stored searches and the number left.
localStorage.estatus = "JSON.stringify({r: window.__run, saved: JSON.parse(localStorage.er_a).length, chars: localStorage.er_a.length, left: JSON.parse(localStorage.eq_a).length})";
// Send the stored searches to scripts/errands/collector.py. This leaves the Maps page.
localStorage.eflush = "const f=document.createElement('form');f.method='POST';f.action='http://127.0.0.1:8765/save';const i=document.createElement('input');i.type='hidden';i.name='d';i.value=localStorage.er_a;f.appendChild(i);document.body.appendChild(f);setTimeout(()=>f.submit(),50);'submitting '+JSON.parse(localStorage.er_a).length";
// Wait 25 seconds inside the page, then report. A hidden page sleeps unless a script runs in it about every 30 seconds.
localStorage.epoke = "(async()=>{await new Promise(r=>setTimeout(r,25000)); return eval(localStorage.estatus)})()";
// Stop and wait for a flush after this many stored searches. localStorage holds about 5 million characters.
localStorage.elimit = "150";

// The queue: every search term in every town. Keep this list the same as queries.json.
const TOWNS = ["Tampines", "Bedok", "Sengkang", "Jurong West", "Woodlands", "Hougang", "Yishun", "Punggol", "Choa Chu Kang", "Ang Mo Kio", "Bukit Batok", "Bukit Merah", "Pasir Ris", "Bukit Panjang", "Toa Payoh", "Serangoon", "Geylang", "Sembawang", "Kallang", "Queenstown", "Clementi", "Jurong East", "Bishan", "Bukit Timah", "Novena", "Marine Parade", "Tengah", "Orchard Road", "Chinatown", "Bugis", "Raffles Place"];
const TERMS = [["stationery", "stationery shop"], ["printing", "printing photocopy shop"], ["photos", "passport photo"], ["shoe-repair", "cobbler shoe repair"], ["keys", "locksmith"], ["watch", "watch repair"], ["tailor", "tailor alteration"], ["laundry", "laundry"], ["laundry", "dry cleaning"], ["phone", "phone repair"], ["computer", "computer repair"], ["bicycle", "bicycle repair"], ["framing", "picture framing"], ["appliance", "appliance repair"], ["optician", "optician"], ["post", "post office"], ["barber", "barber"], ["money", "money changer"], ["money", "pawn shop"], ["pet", "pet grooming"], ["car", "car workshop"], ["aircon", "aircon servicing"], ["handyman", "plumber"], ["handyman", "handyman"], ["jewellery", "jewellery shop"], ["trophy", "trophy engraving"], ["curtain", "curtains and blinds"]];
const queue = [];
for (const t of TOWNS) for (const [c, s] of TERMS) queue.push({ k: c + "|" + s + "|" + t, q: s + " in " + t + ", Singapore" });
localStorage.eq_a = JSON.stringify(queue);
localStorage.er_a = "[]";
