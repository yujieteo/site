// Writes tests/questions/questions.jsonl: questions whose answers this script derives from the source
// data (notes/*.tsv, posts/*/post.md). It does not import src/tables.ts or the row builders,
// so a bug in the API cannot also be in its answer key. Picks are fixed rules, so a rerun on the same data
// gives the same questions. Run: bun tests/questions/derive.ts
import { readFileSync, writeFileSync } from "node:fs";

export interface Question {
  id: string;
  question: string;
  answer: string | number;
  kind: "number" | "integer" | "date" | "text";
  // The date an answer should cite with the figure: the day or month the fact was read.
  as_of: string;
  // Where in the API the answer lives, for the report only. Never shown to a model.
  where: string;
}

type Note = { id: string; text: string; f: Record<string, string> };
function notes(part: string): Note[] {
  return readFileSync(`notes/${part}.tsv`, "utf8").split("\n").filter((l) => l !== "" && !l.startsWith("#")).map((line) => {
    const [id = "", , text = "", ...rest] = line.split("\t");
    return { id, text, f: Object.fromEntries(rest.map((c) => [c.slice(0, c.indexOf("=")), c.slice(c.indexOf("=") + 1)])) };
  });
}

const out: Question[] = [];
const add = (q: Question) => out.push(q);

// The bet ledger.
{
  const bets = notes("forecasts");
  for (const b of [bets[0], bets[Math.floor(bets.length / 2)]]) if (b) add({ id: `bet-price-${b.id}`, question: `In the forecasters' bet ledger on teoyujie.org, what was the market's YES price when ${b.f.by} made bet ${b.id}?`, answer: Number(b.f.price), kind: "number", as_of: b.f.price_at?.slice(0, 10) ?? "", where: "api/bets.txt price" });
  for (const b of [bets[1], bets.at(-1)]) if (b) add({ id: `bet-due-${b.id}`, question: `When is bet ${b.id} by ${b.f.by} in the forecasters' ledger on teoyujie.org due?`, answer: b.f.due ?? "", kind: "date", as_of: "", where: "api/bets.txt due" });
}

// Posts.
add({ id: "papers", question: "How many papers and notes are in the mathematics reading list on teoyujie.org?", answer: readFileSync("posts/mathematics-reading-list/post.md", "utf8").split("\n").filter((l) => /^- \[/.test(l)).length, kind: "integer", as_of: "", where: "api/mathematics-reading-list/index.txt" });

writeFileSync("tests/questions/questions.jsonl", `${out.map((q) => JSON.stringify(q)).join("\n")}\n`);
console.log(`wrote ${out.length} questions`);
