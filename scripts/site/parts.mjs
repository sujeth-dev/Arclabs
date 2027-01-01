// Shared building blocks for the generated pages.
import { stills, films } from "../../data/media.js";
import { services, pillars, serviceHref } from "../../data/services.js";
import { config, contact } from "../../js/config.js";

export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export const icon = (id, cls = "") => `<svg class="${cls || "ico"}" aria-hidden="true" focusable="false"><use href="/assets/brand/arc.svg#${id}"/></svg>`;
export const arrow = `<svg class="arrow" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4 10h12M11 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const ext = `<span class="vh"> (opens in a new tab)</span>`;
export const out = (url, label, cls = "link") => `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}${ext}</a>`;
export const btn = (href, label, ghost = false, attrs = "") => `<a class="btn${ghost ? " btn--ghost" : ""}" href="${href}"${attrs}>${label}</a>`;

/* A photograph: AVIF and WebP at several widths, size reserved. */
export function pic(key, { alt = "", sizes = "100vw", eager = false, cls = "", ratio } = {}) {
  const m = stills[key];
  if (!m) throw new Error(`Missing still: ${key}`);
  const set = (t) => m.widths.map((w) => `/media/work/${key}-${w}.${t} ${w}w`).join(", ");
  const mid = m.widths.includes(960) ? 960 : m.widths.at(-1);
  return `<picture${cls ? ` class="${cls}"` : ""}><source type="image/avif" srcset="${set("avif")}" sizes="${sizes}"><img src="/media/work/${key}-${mid}.webp" srcset="${set("webp")}" sizes="${sizes}" width="${m.w}" height="${m.h}" alt="${esc(alt)}"${ratio ? ` style="aspect-ratio:${ratio}"` : ""} ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}></picture>`;
}
const poster = (key, alt, tall = "") => {
  const f = films[key];
  if (!f) throw new Error(`Missing film: ${key}`);
  return `<picture><source type="image/avif" media="(max-width:759px)" srcset="/media/work/${tall || key}-poster-sm.avif">${tall ? `<source type="image/webp" media="(max-width:759px)" srcset="/media/work/${tall}-poster.webp">` : ""}<source type="image/avif" srcset="/media/work/${key}-poster.avif"><img src="/media/work/${key}-poster.webp" width="${f.w}" height="${f.h}" alt="${esc(alt)}" loading="lazy" decoding="async"></picture>`;
};
/* A silent film loop: poster first, plays only while on screen, can be paused. `tall` is a separate phone cut. */
export function loop(key, { alt = "", eager = false, tall = "" } = {}) {
  const f = films[key];
  if (!f) throw new Error(`Missing film: ${key}`);
  return `<div class="loop" data-loop>${eager ? poster(key, alt, tall).replace('loading="lazy" decoding="async"', 'fetchpriority="high"') : poster(key, alt, tall)}<video muted loop playsinline preload="none" width="${f.w}" height="${f.h}" data-src="/media/work/${key}.mp4"${tall ? ` data-src-tall="/media/work/${tall}.mp4"` : ""} aria-hidden="true" tabindex="-1"></video><button class="loop__btn" type="button" data-loop-toggle hidden><span class="vh">Pause film</span></button></div>`;
}
/* A reel: poster first, plays on request with controls. Works as a plain link without JS. */
export function reel(r) {
  return `<figure class="reel"><a class="reel__play" href="/media/work/${r.film}.mp4" data-reel aria-label="Play ${esc(r.title)}">${poster(r.film, r.alt)}<span class="reel__btn" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M6 3.8v12.4L16.4 10z" fill="currentColor"/></svg></span></a><figcaption>${esc(r.title)}</figcaption></figure>`;
}
export const media = (m, o = {}) => (m.film && !m.still ? loop(m.film, { alt: m.alt }) : pic(m.still, { alt: m.alt, ...o }));
export const chips = (list) => `<ul class="tags" role="list">${list.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;

/* Sketch type: used once per page, on the closing line only (brand kit). */
export const sketch = (lines) => `<span class="sketch">${lines.map((l) => `<span class="sketch__l" data-t="${esc(l)}">${esc(l)}</span>`).join(" ")}</span>`;

export function closing({ title = ["Let’s build", "what’s next."], line = "Tell us what you’re working on. A few sentences is plenty.", href = "/contact/", label = "Start a project", id = "" } = {}) {
  return `<section class="close flip"${id ? ` id="${id}"` : ""} aria-labelledby="close-title">
  <div class="close__pattern" aria-hidden="true"></div>
  <div class="wrap close__in">
    <h2 class="xl" id="close-title">${sketch(title)}</h2>
    <p class="lead">${line}</p>
    <div class="actions">${btn(href, label)}${out(contact.whatsapp, "WhatsApp us", "btn btn--ghost")}</div>
    <p class="close__mail"><a class="link" href="mailto:${contact.email}">${contact.email}</a></p>
  </div>
</section>`;
}

const NAV = [["/work/", "Work"], ["/services/", "Services"], ["/creators-rush/", "Creators Rush"], ["/about/", "About"], ["/contact/", "Contact"]];
const lockup = `<a class="lockup" href="/" aria-label="ARC Labs home"><svg viewBox="0 0 1730.36 420" aria-hidden="true" focusable="false"><use href="/assets/brand/arc.svg#lockup"/></svg></a>`;
const theme = `<button class="tool" type="button" data-theme-toggle aria-pressed="false"><span class="tool__dot" aria-hidden="true"></span><span data-theme-label>Ink</span><span class="vh"> theme</span></button>`;
const cur = (path, href) => (path === href ? ' aria-current="page"' : path.startsWith(href) ? ' aria-current="true"' : "");

export const header = (path) => `<header class="nav">
  <div class="nav__in">
    ${lockup}
    <nav class="nav__links" aria-label="Primary" data-nav-links><span class="nav__dot" aria-hidden="true"><i></i></span><ul role="list">${NAV.map(([h, n]) => h === "/services/"
      ? `<li class="fly"><a href="${h}"${cur(path, h)}>${n}</a><button class="fly__btn" type="button" aria-expanded="false" aria-controls="fly-services" data-fly><svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="vh">Show all services</span></button><div class="fly__panel" id="fly-services" hidden>${pillars.map((p) => `<div><p>${p.name}</p><ul role="list">${p.services.map((s) => services.find((x) => x.slug === s)).map((s) => `<li><a href="${serviceHref(s)}">${esc(s.name)}</a></li>`).join("")}</ul></div>`).join("")}</div></li>`
      : `<li><a href="${h}"${cur(path, h)}>${n}</a></li>`).join("")}</ul></nav>
    <div class="nav__tools">${theme}<a class="btn btn--sm nav__cta" href="/contact/">Start a project</a><button class="btn btn--sm btn--ghost nav__menu" type="button" data-menu-open aria-expanded="false" aria-controls="menu">Menu</button></div>
  </div>
</header>
<dialog class="menu" id="menu" aria-label="Menu">
  <div class="menu__head wrap">${lockup}<button class="btn btn--sm btn--ghost" type="button" data-menu-close>Close</button></div>
  <div class="menu__body wrap">
    <nav aria-label="Menu"><ul role="list">${NAV.map(([h, n]) => `<li><a href="${h}"${cur(path, h)}>${n}</a></li>`).join("")}</ul></nav>
    <div class="menu__foot"><a class="btn" href="/contact/">Start a project</a>${theme}</div>
  </div>
</dialog>`;

/* Rings from the mark, a point riding each one. The glass panel sits over them. */
const footRings = [150, 270, 390, 510, 630].map((r, i) => `<circle cx="700" cy="700" r="${r}" fill="none" stroke="currentColor" stroke-width="34"/><g class="footer__orbit" style="--from:${[-60, 50, -72, 40, -58][i]}deg;--to:${[22, -38, 12, -52, -8][i]}deg"><circle cx="700" cy="${700 - r}" r="${[30, 38, 30, 44, 34][i]}"/></g>`).join("");
export const footer = `<footer class="footer">
  <div class="wrap">
    <div class="footer__grid">
      <svg class="footer__rings" viewBox="0 0 1400 700" fill="currentColor" aria-hidden="true" focusable="false" data-footer-rings>${footRings}</svg>
      <nav class="footer__pages" aria-label="Footer"><ul role="list">${NAV.map(([h, n]) => `<li><a href="${h}">${n}</a></li>`).join("")}</ul></nav>
      <div class="footer__glass">
        <p class="footer__line">A creative, marketing and technology agency in Bengaluru.</p>
        <nav aria-label="Services"><ul role="list">${services.map((s) => `<li><a href="${serviceHref(s)}">${esc(s.name)}</a></li>`).join("")}</ul></nav>
        <ul class="footer__direct" role="list"><li><a href="mailto:${contact.email}">${contact.email}</a></li><li><a href="tel:${contact.phoneE164}">${contact.phone.replaceAll(" ", "&nbsp;")}</a></li><li>${out(contact.whatsapp, "WhatsApp", "")}</li></ul>
      </div>
    </div>
    <svg class="footer__sign" viewBox="50 56 1640 308" role="img" aria-label="ARC Labs"><use href="/assets/brand/arc.svg#lockup" width="1730.36" height="420"/></svg>
    <div class="footer__base"><span>© ARC Labs</span><span data-clock hidden>Bengaluru <time></time></span><a href="/privacy/">Privacy</a><button class="plain" type="button" data-consent-open hidden>Cookie settings</button><button class="plain" type="button" data-motion-toggle aria-pressed="false">Reduce motion</button></div>
  </div>
</footer>`;

export const crumbs = (trail) => `<nav class="crumbs" aria-label="Breadcrumb"><ol role="list">${trail.map(([n, h]) => `<li>${h ? `<a href="${h}">${esc(n)}</a>` : `<span aria-current="page">${esc(n)}</span>`}</li>`).join("")}</ol></nav>`;

export function page({ path, title, description, og = "home", body, scripts = [], css = [], ld, robots = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1", preload = "", canonical, brand, font = "inter-tight-800" }) {
  const url = config.siteUrl + (canonical || path), img = `${config.siteUrl}/assets/og/${og}.jpg`, t = esc(title), d = esc(description);
  return `<!doctype html>
<html lang="en"${brand ? ` data-brand="${brand}"` : ""}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${t}</title>
<meta name="description" content="${d}">
<link rel="canonical" href="${url}">
<meta name="robots" content="${robots}">
<meta name="author" content="ARC Labs">
<meta name="application-name" content="ARC Labs">
<meta name="apple-mobile-web-app-title" content="ARC Labs">
<meta name="geo.region" content="IN-KA">
<meta name="geo.placename" content="Bengaluru">
<link rel="alternate" hreflang="en-IN" href="${url}">
<link rel="alternate" hreflang="x-default" href="${url}">
<meta name="theme-color" content="#17181A">
<meta property="og:locale" content="en_IN">
<meta property="og:type" content="website">
<meta property="og:site_name" content="ARC Labs">
<meta property="og:title" content="${t}">
<meta property="og:description" content="${d}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:alt" content="${t}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${t}">
<meta name="twitter:description" content="${d}">
<meta name="twitter:image" content="${img}">
<meta name="twitter:image:alt" content="${t}">
<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48 96x96">
<link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any">
<link rel="icon" href="/favicon-96.png" type="image/png" sizes="96x96">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/fonts/${font}.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/inter-400.woff2" as="font" type="font/woff2" crossorigin>
${preload}<link rel="stylesheet" href="/css/styles.css">
${css.map((c) => `<link rel="stylesheet" href="/css/${c}.css">\n`).join("")}<script>(function(d){var t;try{t=localStorage.getItem("arc-theme")}catch(e){}d.dataset.theme=t==="light"?"light":"dark";d.classList.add("js");matchMedia("(prefers-reduced-motion:reduce)").matches||d.classList.add("motion")})(document.documentElement)</script>
<script type="module" src="/js/main.js"></script>
${scripts.map((s) => `<script type="module" src="/js/${s}.js"></script>\n`).join("")}<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${header(path)}
<main id="main">
${body}
</main>
${footer}
</body>
</html>
`;
}
