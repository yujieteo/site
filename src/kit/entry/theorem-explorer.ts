import { startTheoremExplorer } from "../theorems/explorer/view.ts";

if (document.getElementById("view-learn")) {
  void startTheoremExplorer("/theorem-explorer/data/meta.json");
}
