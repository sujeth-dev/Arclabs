/* Every page: theme, motion, navigation, films, consent. */
import { reduced, onSystemMotion, onceInView, store } from "./arc.js";
import { initAnalytics, track } from "./analytics.js";

const root = document.documentElement, $$ = (s, el = document) => [...el.querySelectorAll(s)];
root.classList.add("js");

/* ---------- theme (saved) and motion (this page only) */
const syncTheme = () => {
  const ink = root.dataset.theme !== "light";
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", ink ? "#17181A" : "#F1EEE5");
  for (const b of $$("[data-theme-toggle]")) {
    b.setAttribute("aria-pressed", String(ink));
    b.querySelector("[data-theme-label]").textContent = ink ? "Ink" : "Cream";
  }
};
const setTheme = (t) => { root.dataset.theme = t === "light" ? "light" : "dark"; syncTheme(); };
$$("[data-theme-toggle]").forEach((b) => b.addEventListener("click", () => {
  setTheme(root.dataset.theme === "light" ? "dark" : "light");
  store.set("arc-theme", root.dataset.theme);
}));
addEventListener("pageshow", (e) => { if (e.persisted) setTheme(store.get("arc-theme")); });
addEventListener("storage", (e) => { if (e.key === "arc-theme" || e.key === null) setTheme(e.newValue); });
syncTheme();

const syncMotion = () => {
  $$("[data-motion-toggle]").forEach((b) => b.setAttribute("aria-pressed", String(reduced())));
  root.classList.toggle("motion", !reduced());
  document.dispatchEvent(new CustomEvent("arc:motion"));
};
$$("[data-motion-toggle]").forEach((b) => b.addEventListener("click", () => {
  root.dataset.motion = reduced() ? "full" : "reduced";
  syncMotion();
}));
onSystemMotion(syncMotion);

/* ---------- header, services list, mobile menu */
const nav = document.querySelector(".nav");
const onScroll = () => nav.classList.toggle("is-scrolled", scrollY > 8);
addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* The point from the mark rests over the current page and hops to the link in use. */
const links = document.querySelector("[data-nav-links]"), point = links.querySelector(".nav__dot");
const home = links.querySelector("a[aria-current]");
let at = null;
const hop = (a) => {
  if (a === at) return;
  if (!a) { at = null; point.classList.remove("is-on"); return; }
  const from = at, x = a.getBoundingClientRect(), box = links.getBoundingClientRect();
  if (!from) { point.classList.remove("is-ready"); }
  point.style.transform = `translateX(${x.left + x.width / 2 - box.left}px)`;
  point.classList.add("is-on");
  if (from && !reduced()) point.firstElementChild.animate([{ transform: "none" }, { transform: "translateY(-11px)", easing: "cubic-bezier(.5, 0, .8, .6)" }, { transform: "none" }], { duration: 420, easing: "cubic-bezier(.2, .5, .5, 1)" });
  at = a;
  requestAnimationFrame(() => point.classList.add("is-ready"));
};
const reset = () => { at = null; hop(home); };
reset();
document.fonts?.ready.then(reset);
addEventListener("resize", reset);
for (const a of links.querySelectorAll("ul:first-of-type > li > a")) {
  a.addEventListener("pointerenter", () => hop(a));
  a.addEventListener("focus", () => hop(a));
}
links.addEventListener("pointerleave", () => hop(home));
links.addEventListener("focusout", (e) => { if (!links.contains(e.relatedTarget)) hop(home); });

/* footer: the points settle on their rings; local time in Bengaluru */
const rings = document.querySelector("[data-footer-rings]");
onceInView(rings, () => rings.classList.add("is-in"));
const clock = document.querySelector("[data-clock]"), hour = new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });
const tick = () => { clock.lastElementChild.textContent = hour.format(new Date()); };
tick();
clock.hidden = false;
setInterval(tick, 20000);

const flyBtn = document.querySelector("[data-fly]"), fly = document.getElementById("fly-services");
const setFly = (open) => { flyBtn.setAttribute("aria-expanded", String(open)); fly.hidden = !open; };
flyBtn.addEventListener("click", () => setFly(fly.hidden));
flyBtn.parentElement.addEventListener("focusout", (e) => { if (!flyBtn.parentElement.contains(e.relatedTarget)) setFly(false); });
document.addEventListener("pointerdown", (e) => { if (!fly.hidden && !flyBtn.parentElement.contains(e.target)) setFly(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !fly.hidden) { setFly(false); flyBtn.focus(); } });

const menu = document.getElementById("menu"), menuBtn = document.querySelector("[data-menu-open]");
menuBtn.addEventListener("click", () => { menu.showModal(); menuBtn.setAttribute("aria-expanded", "true"); root.style.overflow = "hidden"; });
menu.addEventListener("close", () => { menuBtn.setAttribute("aria-expanded", "false"); root.style.overflow = ""; menuBtn.focus(); });
menu.querySelector("[data-menu-close]").addEventListener("click", () => menu.close());
matchMedia("(min-width: 1024px)").addEventListener("change", (e) => { if (e.matches && menu.open) menu.close(); });

/* ---------- silent loops: load near the screen, play only on screen */
const saver = navigator.connection?.saveData;
for (const el of $$("[data-loop]")) {
  const v = el.querySelector("video"), b = el.querySelector("[data-loop-toggle]");
  let seen = false, wanted = !reduced() && !saver;
  const label = () => { el.classList.toggle("is-paused", !wanted); b.firstElementChild.textContent = wanted ? "Pause film" : "Play film"; };
  const play = () => {
    if (!wanted || !seen) { v.pause(); return; }
    if (!v.src) v.src = v.dataset.srcTall && matchMedia("(max-width: 759.9px)").matches ? v.dataset.srcTall : v.dataset.src;
    v.play().catch((e) => { if (e.name !== "AbortError") { wanted = false; label(); } });
  };
  v.addEventListener("playing", () => el.classList.add("is-playing"));
  b.addEventListener("click", () => { wanted = !wanted; label(); play(); });
  b.hidden = false;
  label();
  const watch = () => new IntersectionObserver(([e]) => { seen = e.isIntersecting; play(); }, { threshold: 0.15 }).observe(el);
  // The first film waits for the page itself, so it never delays the headline.
  if ("hero" in el.dataset && document.readyState !== "complete") addEventListener("load", watch, { once: true }); else watch();
  document.addEventListener("arc:motion", () => { wanted = !reduced() && !saver; label(); play(); });
}

/* ---------- reels: swap the poster for a player on request */
document.addEventListener("click", (e) => {
  const a = e.target.closest("[data-reel]");
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  $$("video[controls]").forEach((x) => x.pause());
  const img = a.querySelector("img"), v = document.createElement("video");
  Object.assign(v, { src: a.href, controls: true, playsInline: true, muted: true, poster: img.currentSrc, width: img.width, height: img.height });
  v.style.aspectRatio = `${img.getAttribute("width")} / ${img.getAttribute("height")}`;
  v.setAttribute("aria-label", a.getAttribute("aria-label").replace(/^Play /, ""));
  a.replaceWith(v);
  v.focus();
  v.play().catch(() => {});
  track("reel_played", { reel: a.pathname.split("/").pop() });
});

/* Drawings that play once, when they are reached. */
$$("[data-steps]").forEach((el) => onceInView(el, () => el.classList.add("is-in"), { threshold: 0.4 }));
syncMotion();
initAnalytics();
