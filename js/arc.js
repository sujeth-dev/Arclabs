/* Small helpers shared by every script. */
const root = document.documentElement;
const system = matchMedia("(prefers-reduced-motion: reduce)");

/* True when motion should be reduced: the visitor's system setting or the footer switch. */
export const reduced = () => root.dataset.motion === "reduced" || (system.matches && root.dataset.motion !== "full");
export const onSystemMotion = (cb) => system.addEventListener("change", cb);

/* Runs cb once, the first time el is on screen (or already passed). */
export function onceInView(el, cb, { threshold = 0.1, rootMargin = "0px 0px -8% 0px" } = {}) {
  if (!el) return;
  if (!("IntersectionObserver" in window)) { cb(); return; }
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting || e.boundingClientRect.bottom < 0)) { io.disconnect(); cb(); }
  }, { threshold, rootMargin });
  io.observe(el);
}

/* Storage that never throws (private windows, blocked storage). */
export const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* ignore */ } },
};
