/* Photography & Film: filter the photographs and view them full screen. */
import { viewer } from "./viewer.js";
import { track } from "./analytics.js";

const shots = [...document.querySelectorAll("[data-shot]")], bar = document.querySelector("[data-gallery-filters]");
const buttons = [...bar.querySelectorAll("button")];
bar.hidden = false;
buttons.forEach((b) => b.addEventListener("click", () => {
  buttons.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  shots.forEach((s) => { s.hidden = Boolean(b.dataset.kind) && !s.dataset.kinds.split(" ").includes(b.dataset.kind); });
  track("filter_used", { gallery: b.dataset.kind || "all" });
}));
const dialog = document.querySelector("[data-viewer]"), big = dialog.querySelector("[data-viewer-img]");
viewer({ dialog, name: "viewer", items: () => shots.filter((s) => !s.hidden) })((a) => {
  const img = a.querySelector("img");
  big.width = img.getAttribute("width"); big.height = img.getAttribute("height");
  big.src = a.href; big.alt = img.alt;
  return img.alt;
});
