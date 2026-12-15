import { mountOrdinaryLifeWorkbench } from "../ordinarylife/ui/workbench.ts";

const root = document.getElementById("ordinary-life-lab");
if (root) {
  void mountOrdinaryLifeWorkbench({ root, dataBaseUrl: "/ordinary-life-lab/data" });
}
