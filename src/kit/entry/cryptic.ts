import { mountMinuteCryptic } from "../cryptic/ui.ts";

const root = document.getElementById("minute-cryptic");
if (root) {
  void mountMinuteCryptic({ root, dataUrl: "/minute-cryptic/data/clues.json.gz" });
}
