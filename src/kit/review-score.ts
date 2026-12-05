// Invert Hoeffding's one-sided KL bound for independent variables bounded in [0,1].
// The Bernoulli KL appears in the bound even though star scores can take five values.
export function reviewFloor(stars: number, count: number | null, family: number, blockSize = 1): number | undefined {
  if (!Number.isSafeInteger(count) || count === null || count < 1 || !Number.isFinite(family) || family < 1 ||
      !Number.isFinite(stars) || stars < 1 || stars > 5 || !Number.isFinite(blockSize) || blockSize < 1) return undefined;
  const mean = Math.max(0, (stars - 0.05 - 1) / 4);
  const target = Math.log(family / 0.05) * blockSize / count;
  return 1 + 4 * lowerProbability(mean, target);
}

function lowerProbability(mean: number, target: number): number {
  if (mean <= 0) return 0;
  if (mean >= 1) return Math.exp(-target);
  let low = 0;
  let high = mean;
  for (let i = 0; i < 60; i++) {
    const p = (low + high) / 2;
    if (p === 0) return 0;
    const kl = mean * Math.log(mean / p) + (1 - mean) * (Math.log1p(-mean) - Math.log1p(-p));
    if (kl > target) low = p;
    else high = p;
  }
  return low;
}

export function floorBand(score: number): number {
  // Round down so the displayed lower bound stays conservative.
  return Math.floor(score * 100) / 100;
}

export interface ReviewPeer {
  cuisine: number;
  kind: string;
  named: number;
  rating?: { stars: number; reviews: number | null } | undefined;
  reviewScore?: number | undefined;
  interval?: [number, number] | undefined;
  comparison?: { adjusted: number; wins: number; losses: number; total: number; rated: number } | undefined;
}

// Match the directory's mixture of venue types and guide visibility within each cuisine.
// Each group contributes its observed wins plus a KL-discounted estimate for its missing peers.
export function rankCuisinePeers(rows: ReviewPeer[], family: number, unknown: number, block: number, contamination: number, extrapolate = true): void {
  type Cell = { total: number; observed: ReviewPeer[] };
  const groups = new Map<number, Map<string, Cell>>();
  const cellOf = (r: ReviewPeer) => r.kind + (r.named ? "/guide" : "/other");
  for (const row of rows) {
    row.interval = undefined;
    row.reviewScore = undefined;
    row.comparison = undefined;
    const r = row.rating;
    if (r) {
      // Two tails for each branch. Reflecting the scale gives the upper limit.
      const lower = reviewFloor(r.stars, r.reviews, 2 * family, block);
      const reflected = reviewFloor(6 - r.stars, r.reviews, 2 * family, block);
      if (lower !== undefined && reflected !== undefined) {
        row.interval = [
          Math.max(1, (lower - 5 * contamination) / (1 - contamination)),
          Math.min(5, (6 - reflected - contamination) / (1 - contamination)),
        ];
        row.reviewScore = floorBand(row.interval[0]);
      }
    }
    if (row.cuisine === unknown) continue;
    let cells = groups.get(row.cuisine);
    if (!cells) groups.set(row.cuisine, cells = new Map());
    const key = cellOf(row);
    let cell = cells.get(key);
    if (!cell) cells.set(key, cell = { total: 0, observed: [] });
    cell.total++;
    if (row.interval) cell.observed.push(row);
  }
  for (const row of rows) {
    const cells = groups.get(row.cuisine);
    if (!row.interval || !cells) continue;
    let total = 0, rated = 0, wins = 0, losses = 0, weightedWins = 0;
    for (const [key, cell] of cells) {
      const own = Number(key === cellOf(row));
      const n = cell.total - own;
      const sampled = cell.observed.length - own;
      total += n;
      rated += sampled;
      if (!sampled) continue;
      let cellWins = 0;
      for (const peer of cell.observed) {
        if (peer === row) continue;
        if (peer.interval![1] < row.interval[0]) cellWins++;
        if (peer.interval![0] > row.interval[1]) losses++;
      }
      wins += cellWins;
      // Only extrapolate to unobserved peers. Choose the least favourable win rate
      // within a KL radius of log(20)/sampled around the observed cell fraction.
      const cautiousRate = extrapolate ? lowerProbability(cellWins / sampled, Math.log(20) / sampled) : 0;
      weightedWins += cellWins + (n - sampled) * cautiousRate;
    }
    if (rated && total) row.comparison = { adjusted: Math.floor(1000 * weightedWins / total) / 10, wins, losses, total, rated };
  }
}
