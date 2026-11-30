// Invert Hoeffding's one-sided KL bound for independent variables bounded in [0,1].
// The Bernoulli KL appears in the bound even though star scores can take five values.
export function reviewFloor(stars: number, count: number | null, family: number, blockSize = 1): number | undefined {
  if (!Number.isSafeInteger(count) || count === null || count < 1 || family < 1 ||
      !Number.isFinite(stars) || stars < 1 || stars > 5 || blockSize < 1) return undefined;
  const mean = Math.max(0, (stars - 0.05 - 1) / 4);
  const target = Math.log(family / 0.05) * blockSize / count;
  let low = 0;
  let high = mean;
  for (let i = 0; i < 60; i++) {
    const p = (low + high) / 2;
    if (p === 0) return 1;
    const kl = mean * Math.log(mean / p) + (1 - mean) * (Math.log1p(-mean) - Math.log1p(-p));
    if (kl > target) low = p;
    else high = p;
  }
  return 1 + 4 * low;
}

export function floorBand(score: number): number {
  // Round down so the displayed lower bound stays conservative.
  return Math.floor(score * 100) / 100;
}
