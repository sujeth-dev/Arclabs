/* Brand Identity: view a logo full screen on its own ground. */
import { viewer } from "./viewer.js";

const dialog = document.querySelector("[data-mark-viewer]"), stage = dialog.querySelector("[data-mark-stage]"), big = stage.querySelector("img");
viewer({ dialog, name: "mark", items: () => [...document.querySelectorAll("[data-mark]")] })((a) => {
  const img = a.querySelector("img");
  big.width = img.getAttribute("width"); big.height = img.getAttribute("height");
  big.src = a.href; big.alt = img.alt;
  stage.style.background = a.style.background;
  return a.nextElementSibling.textContent;
});
