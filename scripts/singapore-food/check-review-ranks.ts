// Withhold entire peer branches, preserving their cuisine, kind and guide visibility.
// Use only counted branches as the pseudo-population so the hidden comparison is observable.
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { rankCuisinePeers, type ReviewPeer } from "../../src/kit/review-score.ts";

const base = new URL("../../posts/singapore-food/data/", import.meta.url);
const read = (name: string) => JSON.parse(readFileSync(new URL(name + ".json", base), "utf8"));
const data = read("ranked"), rest = read("rest"), ratings = read("ratings");
const family = data.places.length + rest.length;
const rows: (ReviewPeer & { id: string })[] = [];
for (const p of [...data.places, ...rest]) {
  const id = p[0];
  if (!data.directoryAudit?.[id]?.hide && ratings[id]?.reviews && data.cuisines[p[3]]) {
    rows.push({ id, cuisine: p[3], kind: p[2], named: p.length > 20 ? p[27] : p[7], rating: ratings[id] });
  }
}
rankCuisinePeers(rows, family, data.cuisines.indexOf(""), 1, 0);
for (const scenario of ["random", "guide-skewed"]) {
  const masked = rows.map(r => {
    const random = createHash("sha256").update("audit-v1:" + r.id).digest().readUInt32BE() / 2 ** 32;
    const keep = scenario === "random" ? 0.65 : r.named ? 0.85 : 0.35;
    return { ...r, rating: random < keep ? r.rating : undefined };
  });
  rankCuisinePeers(masked, family, data.cuisines.indexOf(""), 1, 0);
  let n = 0, overshoot = 0, absolute = 0, naiveAbsolute = 0;
  masked.forEach((r, i) => {
    const truth = rows[i]?.comparison;
    const subset = r.comparison;
    if (!truth || !subset || subset.rated === subset.total) return;
    const observed = 100 * truth.wins / truth.total;
    n++;
    if (subset.adjusted > observed) overshoot++;
    absolute += Math.abs(subset.adjusted - observed);
    naiveAbsolute += Math.abs(100 * subset.wins / subset.rated - observed);
  });
  console.log(scenario, { evaluated: n, overshoot, meanAbsoluteErrorPp: absolute / n, observedOnlyErrorPp: naiveAbsolute / n });
}
