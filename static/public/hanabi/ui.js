// SPDX-License-Identifier: GPL-3.0-only
const script = document.createElement("script");
script.src = new URL("./start.js?v=9d2702b18d0cfa9e", import.meta.url).href;
script.dataset.game = "./game.js?v=79625aff5a8d4a97";
document.head.append(script);
