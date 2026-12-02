// SPDX-License-Identifier: GPL-3.0-only
const script = document.createElement("script");
script.src = new URL("./start.js?v=9d2702b18d0cfa9e", import.meta.url).href;
script.dataset.game = "./game.js?v=108be2d9648538f4";
document.head.append(script);
