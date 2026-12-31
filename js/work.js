/* Work hub: filters live in the address, so a filtered view can be shared. */
import { track } from "./analytics.js";

const h = location.hash;
if (/^#(logos|mark-[a-z-]+|cub-and-co|sandune)$/.test(h)) location.replace(`/work/brand-identity/${h}`);
else if (h === "#web-projects") location.replace("/work/digital-experiences/");

const bar = document.querySelector("[data-filters]"), tiles = [...document.querySelectorAll("[data-tiles] .tile")];
const buttons = [...bar.querySelectorAll("[data-type]")], select = bar.querySelector("[data-sector-select]");
const empty = document.querySelector("[data-empty]"), status = document.querySelector("[data-filter-status]");
const read = () => {
  const q = new URLSearchParams(location.search), type = q.get("type") || "", sector = q.get("sector") || "";
  return { type: buttons.some((b) => b.dataset.type === type) ? type : "", sector: [...select.options].some((o) => o.value === sector) ? sector : "" };
};
function show({ type, sector }, say) {
  let n = 0;
  for (const t of tiles) {
    const on = (!type || t.dataset.types.split(" ").includes(type)) && (!sector || t.dataset.sector === sector);
    t.hidden = !on;
    n += on;
  }
  buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.type === type)));
  select.value = sector;
  empty.hidden = n > 0;
  if (say) status.textContent = `${n} ${n === 1 ? "project" : "projects"}`;
}
function go(next) {
  const q = new URLSearchParams(Object.entries(next).filter(([, v]) => v));
  history.pushState(null, "", q.size ? `?${q}` : location.pathname);
  show(next, true);
  track("filter_used", next);
}
buttons.forEach((b) => b.addEventListener("click", () => go({ ...read(), type: b.dataset.type })));
select.addEventListener("change", () => go({ ...read(), sector: select.value }));
document.querySelector("[data-clear]").addEventListener("click", () => { go({ type: "", sector: "" }); buttons[0].focus(); });
addEventListener("popstate", () => show(read(), true));
bar.hidden = false;
show(read());
