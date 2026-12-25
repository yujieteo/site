export function postOrder<T extends { children: T[] }>(root: T): { n: T; depth: number }[] {
  const out: { n: T; depth: number }[] = [];
  const frames = [{ n: root, depth: 0, at: 0 }];
  for (let f = frames[frames.length - 1]; f !== undefined; f = frames[frames.length - 1]) {
    const child = f.n.children[f.at];
    if (child === undefined) {
      out.push({ n: f.n, depth: f.depth });
      frames.pop();
    } else {
      f.at++;
      frames.push({ n: child, depth: f.depth + 1, at: 0 });
    }
  }
  return out;
}
