/* Services rows: the picture follows the service. Home also forwards old links. */
const box = document.querySelector("[data-expert]");
if (box) {
  const images = [...box.querySelectorAll("[data-for]")];
  const show = (e) => {
    const slug = e.target.closest("[data-service]")?.dataset.service;
    if (slug) images.forEach((i) => i.classList.toggle("is-on", i.dataset.for === slug));
  };
  box.addEventListener("pointerover", show);
  box.addEventListener("focusin", show);
}
const q = new URLSearchParams(location.search), file = location.hash.match(/^#file-([a-z-]+)$/);
if (location.pathname === "/") {
  if (file) location.replace(`/work/${file[1]}/`);
  else if (q.has("need") || q.has("element")) location.replace(`/contact/${location.search}`);
}
/* A link to one capability opens it. */
const open = () => { const d = location.hash && document.getElementById(location.hash.slice(1)); if (d?.tagName === "DETAILS") { d.open = true; d.scrollIntoView(); } };
addEventListener("hashchange", open);
open();

/* After keyboard focus leaves the logo row, it goes back to its place and moves on. */
const row = document.querySelector(".clients__view");
row?.addEventListener("focusout", (e) => { if (!row.contains(e.relatedTarget)) row.scrollLeft = 0; });

/* The rings on Home keep turning while they are on screen. */
const orbit = document.querySelector(".hero__reel");
if (orbit) new IntersectionObserver(([e]) => orbit.classList.toggle("is-away", !e.isIntersecting)).observe(orbit);
