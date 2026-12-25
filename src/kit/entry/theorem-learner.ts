import { startTheoremLearner } from "../theorems/learner/view.ts";

if (document.getElementById("view-proof")) {
  void startTheoremLearner("/theorem-learner/data/meta.json");
}
