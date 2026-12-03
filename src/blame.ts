import { today } from "./notes.ts";

// The day each line of a file last changed in git. Falls back to the file's last commit date (or today)
// when git history is unavailable or a literal spans multiple lines.

const cache = new Map<string, { text: string; day: string }[]>();

function blame(file: string): { text: string; day: string }[] {
  const hit = cache.get(file);
  if (hit) return hit;
  const run = Bun.spawnSync(["git", "blame", "--line-porcelain", "--", file]);
  if (run.exitCode !== 0) {
    cache.set(file, []);
    return [];
  }
  const lines: { text: string; day: string }[] = [];
  let time = 0;
  let committed = true;
  for (const line of run.stdout.toString().split("\n")) {
    if (/^[0-9a-f]{40} /.test(line)) committed = !line.startsWith("0000000000000000000000000000000000000000");
    else if (line.startsWith("committer-time ")) time = Number(line.slice(15));
    else if (line.startsWith("\t")) lines.push({ text: line.slice(1), day: committed ? new Date(time * 1000).toISOString().slice(0, 10) : today() });
  }
  cache.set(file, lines);
  return lines;
}

export function lineDay(file: string, needles: readonly string[]): string {
  const found = blame(file).find((line) => needles.every((needle) => line.text.includes(needle)));
  return found ? found.day : lastChanged(file);
}

// The day a file or folder last changed in a commit.
const changedCache = new Map<string, string>();
export function lastChanged(path: string): string {
  const hit = changedCache.get(path);
  if (hit) return hit;
  const run = Bun.spawnSync(["git", "log", "-1", "--format=%cs", "--", path]);
  const day = run.exitCode === 0 ? run.stdout.toString().trim() : "";
  const dirty = Bun.spawnSync(["git", "status", "--porcelain", "--", path]).stdout.toString().trim() !== "";
  const result = dirty || day === "" ? today() : day;
  changedCache.set(path, result);
  return result;
}

// The commit the site is built from and its time, so two builds of one commit give the same bytes.
export function headCommit(): { commit: string; at: string } {
  const run = Bun.spawnSync(["git", "log", "-1", "--format=%H %cI"]);
  const [commit = "", at = ""] = run.exitCode === 0 ? run.stdout.toString().trim().split(" ") : [];
  const parsed = at ? new Date(at) : new Date();
  const iso = Number.isFinite(parsed.getTime()) ? parsed.toISOString() : new Date().toISOString();
  return { commit, at: iso.replace(/\.\d{3}Z$/, "Z") };
}
