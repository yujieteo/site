// The arXiv number in what a reader pastes: a bare number, or a link to the abstract, the PDF or the HTML page.
// New numbers look like 2506.20028, with an optional version. Old ones look like math/0211159 or math.AG/0211159.
const NEW_ID = /(?<![\d.])(\d{4}\.\d{4,5})(v\d+)?(?![\d])/;
const OLD_ID = /(?<![A-Za-z.-])([a-z][a-z-]+(?:\.[A-Za-z-]+)?\/\d{7})(v\d+)?(?!\d)/;

export function arxivId(input: string): string | null {
  const text = input.trim();
  const found = NEW_ID.exec(text) ?? OLD_ID.exec(text);
  if (found === null) return null;
  return `${found[1] ?? ""}${found[2] ?? ""}`;
}

// arXiv serves the HTML of a paper here with "Access-Control-Allow-Origin: *". A paper with no HTML version answers 404.
export function htmlUrl(id: string): string {
  return `https://arxiv.org/html/${id}`;
}
