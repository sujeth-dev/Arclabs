// Every public page. Copy lives here; project and service facts live in /data.
import { readFile } from "node:fs/promises";
import { work, records, collections, sectors, countFor, bySlug } from "../../data/work.js";
import { services, pillars, serviceBySlug, serviceHref } from "../../data/services.js";
import { capabilities, outcomes } from "../../data/capabilities.js";
import { logos } from "../../data/logos.js";
import { films, stills } from "../../data/media.js";
import { contact } from "../../js/config.js";
import { esc, icon, arrow, out, btn, pic, loop, reel, media, chips, closing, crumbs } from "./parts.mjs";
import { card, banner, clientCard, clientGround } from "./cards.mjs";

const exhibits = (await readFile("scripts/site/brand-exhibits.html", "utf8")).replace(/\r\n/g, "\n");
const logoMotion = (await readFile("scripts/site/logo-motion.svg", "utf8")).replace(/\r\n/g, "\n").trim();
const blank = "data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=";
const typeName = (t) => collections.find((c) => c.type === t).name;
const colHref = (t) => `/work/${collections.find((c) => c.type === t).slug}/`;
const caseHref = (w) => `/work/${w.slug}/`;
const status = (s) => (s === "In progress" || s === "Ready for launch" ? `<span class="status">${s}</span>` : "");

/* One project in a grid. Picture first, then the name, one sentence and the scope. */
function tile(w, { span = 6, ratio = "3/2", sizes, level = 3, id = "", eager = false, cover, solo = false } = {}) {
  const c = cover || w.cover, size = sizes || `(min-width:900px) ${Math.round((span / 12) * 100)}vw, 100vw`;
  const pict = !cover && clientCard(w.slug) || (c.film ? loop(c.film, { alt: c.alt, eager }) : pic(c.still, { alt: c.alt, sizes: size }));
  return `<article class="tile${solo ? " tile--solo" : ""}" style="--span:${span};--ratio:${ratio}"${id ? ` id="${id}"` : ""} data-types="${w.types.join(" ")}" data-sector="${w.sector}">
  <div class="tile__media">${pict}</div>
  <div class="tile__text"><h${level} class="title"><a href="${caseHref(w)}">${esc(w.name)}</a>${status(w.status)}</h${level}><p>${esc(w.line)}</p>${chips(w.scope.slice(0, 3))}</div>
</article>`;
}
function recordTile(r, { span = 4, ratio = "3/2", level = 3 } = {}) {
  return `<article class="tile tile--record" style="--span:${span};--ratio:${ratio}" data-types="${r.types.join(" ")}" data-sector="${r.sector}">
  <div class="tile__media"><img src="${r.image.src}" alt="${esc(r.image.alt)}" loading="lazy" decoding="async" width="${r.image.w || 940}" height="${r.image.h || 840}"></div>
  <div class="tile__text"><h${level} class="title"><a href="${r.href}">${esc(r.name)}</a>${r.status === "Earlier work" ? '<span class="status">Earlier work</span>' : ""}</h${level}><p>${esc(r.line)}</p>${chips([r.kind])}</div>
</article>`;
}

/* ------------------------------------------------------------------ Home */
const clientLogos = [["melukote", "Melukote Cafe", "melukote-cafe", 240, 240], ["tesorio", "Tesorio, The Sourdough Pizza Kitchen", "tesorio", 714, 240], ["nook-43", "Nook 43", "nook-43", 670, 240], ["quarter-stories", "Quarter Stories Bar & Kitchen", "quarter-stories", 900, 111]];
const steps = [["Discover", "Your business, your customers and the real problem."], ["Plan", "What to make, in what order, and how we will know it worked."], ["Create &amp; Build", "Designed, shot, written and built by one team."], ["Improve &amp; Grow", "Keep what works, change what doesn’t, and do more of it."]];
/* The steps sit on the curve from the ARC mark, repeated. */
const arcade = `<svg class="steps__arc" viewBox="0 0 1200 170" preserveAspectRatio="none" aria-hidden="true" focusable="false">${[[0, 330, 95], [330, 660, 118], [660, 1000, 150]].map(([a, b, h]) => { const w = b - a, y = 160, t = y - h; return `<path pathLength="1" d="M${a} ${y}C${a + w * 0.15} ${y - h * 0.6} ${a + w * 0.317} ${t} ${a + w / 2} ${t}S${b - w * 0.15} ${y - h * 0.6} ${b} ${y}"/>`; }).join("")}</svg>`;
export const process = (heading = "How we work.", level = 2) => `<section class="section" id="process" aria-labelledby="process-title"><div class="wrap">
  <h${level} class="l" id="process-title">${heading}</h${level}>
  <div class="steps" data-steps>${arcade}<ol role="list">${steps.map(([n, l]) => `<li><h3 class="title">${n}</h3><p>${l}</p></li>`).join("")}</ol></div>
</div></section>`;

const serviceRows = (withMedia = true) => `<div class="expert" data-expert>
  <div class="expert__list">${pillars.map((p) => `<div class="expert__group"><h3 class="expert__pillar">${p.name}<span>${p.line}</span></h3><ul role="list">${p.services.map(serviceBySlug).map((s) => `<li><a href="${serviceHref(s)}" data-service="${s.slug}"><span class="expert__name">${esc(s.name)}</span><span class="expert__line">${esc(s.line)}</span>${arrow}</a></li>`).join("")}</ul></div>`).join("")}</div>
  ${withMedia ? `<div class="expert__stage" aria-hidden="true">${pillars.flatMap((p) => p.services).map(serviceBySlug).map((s, i) => `<div class="expert__img${i ? "" : " is-on"}" data-for="${s.slug}">${card(s.slug, { label: esc(s.name) })}</div>`).join("")}</div>` : ""}
</div>`;

/* Rings from the supergraphic pattern. A point rides each one. */
const heroRings = '<circle class="hero__disc" cx="800" cy="900" r="800"/>' + [112, 212, 312, 412, 512, 612, 712].map((r, i) => `<circle cx="800" cy="900" r="${r}" fill="none" stroke="currentColor" stroke-width="30"/><g class="hero__orbit" style="--from:${[-70, 64, -40, 78, -62, 44, -74][i]}deg;--to:${[14, -26, 34, -12, 24, -33, 9][i]}deg"><circle cx="800" cy="${900 - r}" r="${[30, 26, 38, 30, 44, 28, 38][i]}"/></g>`).join("") + '<circle cx="800" cy="900" r="52"/>';
const home = {
  path: "/", file: "index.html", name: "Home", og: "home", scripts: ["home"],
  title: "ARC Labs | Creative and Digital Marketing Agency in Bengaluru",
  description: "ARC Labs is a Bengaluru (Bangalore) agency for brand design, social media, creators, photography, performance marketing, SEO, websites and custom systems. Design. Build. Grow.",
  body: `<section class="hero" aria-labelledby="hero-title">
  <div class="wrap hero__top"><h1 class="hero__title" id="hero-title"><span>Design.</span> <span>Build.</span> <span>Grow.</span></h1></div>
  <div class="hero__stage">
    <div class="wrap hero__copy">
      <div class="hero__lead"><p class="lead">Creative, marketing and technology for brands moving forward.</p></div>
      <div class="hero__act"><p>From the first impression to the next customer, we bring brand, content, growth and digital experiences together.</p><div class="actions">${btn("#work", "Explore our work")}${btn("/contact/", "Start a project", true)}</div></div>
    </div>
    <div class="hero__reel" aria-hidden="true">
      <svg class="hero__rings" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" focusable="false">${heroRings}</svg>
    </div>
  </div>
</section>

<section class="clients" aria-label="Current clients"><div class="wrap"><p>Working with</p><ul role="list">${clientLogos.map(([f, n, s, w, h]) => `<li><a href="/work/${s}/"><img src="/assets/clients/${f}.webp" alt="${esc(n)}" width="${w}" height="${h}" loading="lazy" decoding="async"></a></li>`).join("")}</ul></div></section>

<section class="section flip" id="work" aria-labelledby="work-title"><span id="lab" class="anchor"></span><div class="wrap">
  <div class="head"><h2 class="l" id="work-title">Work you can<br>walk into.</h2><p>${btn("/work/", "See all work", true)}</p></div>
  <div class="tiles">
    ${["quarter-stories", "melukote-cafe", "tesorio", "nook-43"].map((s) => tile(bySlug(s))).join("\n    ")}
  </div>
  <div class="subhead"><h3 class="title">Digital experiences</h3><a class="link" href="/work/digital-experiences/">All eight projects</a></div>
  <div class="tiles">
    ${tile(bySlug("the-possah"), { span: 4, ratio: "16/10", level: 4 })}
    ${tile(bySlug("velmont"), { span: 4, ratio: "16/10", level: 4 })}
    ${tile(bySlug("zingara"), { span: 4, ratio: "16/10", level: 4 })}
  </div>
</div></section>

<section class="section" id="elements" aria-labelledby="services-title"><div class="wrap">
  <div class="head"><h2 class="l" id="services-title">One team<br>for all of it.</h2><p>${btn("/services/", "All services", true)}</p></div>
  ${serviceRows()}
</div></section>

<section class="rush flip" aria-labelledby="rush-title"><div class="rush__pattern" aria-hidden="true"></div><div class="wrap rush__in">
  <div class="rush__media">${card("creators-rush", { label: "Creators Rush" })}</div>
  <div class="rush__text"><h2 class="l" id="rush-title">Good stories travel further.</h2><p class="lead">Creators Rush matches your brand with people your customers already listen to.</p><p>We find the right local creators and communities, agree the terms, write the brief and run it through to the report. That covers creator visits, content made for your own page, and college campaigns.</p><div class="actions">${btn("/creators-rush/", "See Creators Rush")}</div></div>
</div></section>

<section class="section" aria-labelledby="film-title"><div class="wrap"><div class="head"><h2 class="l" id="film-title">Shot where<br>it happens.</h2><p>${btn("/work/photography-film/", "See photography and film", true)}</p></div><div class="reelwide">${loop("reel/arc-showreel", { alt: "Our showreel, starting with a pizza leaving the wood-fired oven at Tesorio" })}</div><p class="caption">Filmed for Melukote Cafe, Tesorio, Nook 43 and Quarter Stories.</p></div></section>

<span id="approach" class="anchor"></span>
${process()}

<section class="section section--tight" aria-labelledby="sectors-title"><div class="wrap">
  <h2 class="title" id="sectors-title">Who we work with.</h2>
  <ul class="sectors" role="list">${sectors.map((s) => `<li><a href="/work/?sector=${s.key}"><span class="expert__name">${s.name}</span><span class="expert__line">${s.line}</span>${arrow}</a></li>`).join("")}</ul>
</div></section>
${closing({ id: "contact" })}`,
};

/* ------------------------------------------------------------------ Work */
const hubLayout = { "melukote-cafe": [6, "3/2"], tesorio: [6, "3/2"], "nook-43": [6, "3/2"], "quarter-stories": [6, "3/2"], lmf: [6, "16/10"], "the-possah": [6, "16/10"] };
const filterBar = `<div class="filters" data-filters hidden><div role="group" aria-label="Filter by type"><button type="button" data-type="" aria-pressed="true">All <span>${countFor()}</span></button>${collections.map((c) => `<button type="button" data-type="${c.type}" aria-pressed="false">${esc(c.name)} <span>${countFor(c.type)}</span></button>`).join("")}</div>
  <label class="select"><span>Sector</span><select data-sector-select><option value="">All sectors</option>${sectors.map((s) => `<option value="${s.key}">${s.name}</option>`).join("")}</select></label></div>`;
const hub = {
  path: "/work/", file: "work/index.html", name: "Work", og: "work", scripts: ["work"],
  title: "Work | Social, Film, Websites and Brand Identity by ARC Labs",
  description: "Selected ARC Labs work: social content and film for Melukote Cafe, Tesorio, Nook 43 and Quarter Stories, plus websites, e-commerce and brand identities.",
  body: `<section class="top"><div class="wrap"><h1 class="xl">Work that moves brands forward.</h1></div></section>
<section class="section section--first" aria-label="Projects"><div class="wrap">
  ${filterBar}
  <p class="vh" role="status" data-filter-status></p>
  <span id="web-projects" class="anchor"></span><span id="logos" class="anchor"></span>
  <div class="tiles" data-tiles>
    ${work.map((w) => { const [s, r] = hubLayout[w.slug] || [4, "16/10"]; return tile(w, { span: s, ratio: r, level: 2, id: w.types[0] === "digital" ? `file-${w.slug}` : "", eager: w === work[0] }); }).join("\n    ")}
    ${records.map((r) => recordTile(r, { span: r.types[0] === "brand" ? 6 : 4, ratio: r.types[0] === "brand" ? "3/2" : "16/5", level: 2 })).join("\n    ")}
  </div>
  <p class="empty" data-empty hidden>Nothing matches both filters yet. <button class="link plain" type="button" data-clear>Show all work</button></p>
  <nav class="collections collections--end" aria-label="Collections"><p class="title">See more of one kind.</p><ul role="list">${collections.map((c) => `<li><a class="link" href="/work/${c.slug}/">${esc(c.name)}</a></li>`).join("")}</ul></nav>
</div></section>
${closing()}`,
};

/* ------------------------------------------------------- Project pages */
function block(b) {
  const note = b.note ? `<p class="caption">${esc(b.note)}</p>` : "";
  const col = (n) => `(min-width:900px) ${Math.round(100 / n)}vw, 100vw`;
  if (b.wide) return `<div class="story__wide">${pic(b.wide.still, { alt: b.wide.alt, sizes: "100vw" })}${note}</div>`;
  if (b.pair) return `<div class="wrap"><div class="story__grid" style="--n:2">${b.pair.map((m) => pic(m.still, { alt: m.alt, sizes: col(2) })).join("")}</div>${note}</div>`;
  if (b.trio) return `<div class="wrap"><div class="story__grid" style="--n:3">${b.trio.map((m) => pic(m.still, { alt: m.alt, sizes: col(3) })).join("")}</div>${note}</div>`;
  if (b.reels) { const two = b.reels.length === 2; return `<div class="wrap"><div class="reels" style="--n:${Math.max(3, b.reels.length)}">${b.reels.map(reel).join("")}${two ? `<p class="title reels__note">${esc(b.note)}</p>` : ""}</div>${two ? "" : note}</div>`; }
  if (b.posters) return `<div class="posters${b.pattern ? " posters--pattern" : ""}" style="--stage:${b.ground}${b.pattern ? `;--pattern:url(/media/work/${b.pattern}-${stills[b.pattern].widths.at(-1)}.webp);--tile:${b.tile ? `${b.tile}px` : "cover"}` : ""}"><div class="wrap"><div class="posters__row" style="--n:${b.posters.length}">${b.posters.map((m) => pic(m.still, { alt: m.alt, sizes: `(min-width:900px) ${Math.round(100 / b.posters.length)}vw, 50vw` })).join("")}</div></div></div>${b.note ? `<div class="wrap posters__note">${note}</div>` : ""}`;
  if (b.words) return `<div class="wrap"><p class="story__words title">${esc(b.words)}</p></div>`;
  if (b.screens) return `<div class="wrap"><div class="screens">${pic(b.screens.desktop, { alt: b.screens.alt, sizes: "(min-width:900px) 70vw, 100vw" })}${pic(b.screens.mobile, { alt: b.screens.altMobile, sizes: "(min-width:900px) 22vw, 60vw" })}</div></div>`;
  return "";
}
const light = (hex = "#000000") => [1, 3, 5].reduce((n, i, k) => n + parseInt(hex.slice(i, i + 2), 16) * [0.3, 0.59, 0.11][k], 0) > 140;
const groundOf = (w) => clientGround[w.slug] || w.ground || "#0d0d0e";
const digitalStory = (w) => [{ screens: { desktop: `${w.slug}/${w.cover.still.endsWith("-2") ? "desktop" : "desktop-2"}`, mobile: `${w.slug}/mobile`, alt: `A second view of the ${w.name} website`, altMobile: `The ${w.name} website on a phone` } }];
const projectPages = work.map((w, i) => {
  const next = work[(i + 1) % work.length], digital = w.types[0] === "digital";
  const hero = digital
    ? `<div class="case__stage" style="--stage:${w.ground || "#101010"}"><div class="wrap">${pic((w.hero || w.cover).still, { alt: (w.hero || w.cover).alt, eager: true, sizes: "(min-width:900px) 80vw, 100vw" })}</div></div>`
    : `<div class="case__hero">${w.hero.film ? loop(w.hero.film, { alt: w.hero.alt, eager: true }) : pic(w.hero.still, { alt: w.hero.alt, eager: true, sizes: "100vw" })}</div>`;
  const story = w.story || digitalStory(w);
  const col = collections.find((c) => c.type === w.types[0]);
  return {
    path: caseHref(w), file: `work/${w.slug}/index.html`, name: w.name, og: w.slug, parent: "/work/", project: w,
    title: `${w.name}: ${w.scope.slice(0, 2).join(" and ").replace(/^(.)(.*)$/, (_, a, b) => a + b.toLowerCase())} | ARC Labs`, description: w.description,
    body: `<article class="case">
<header class="top top--case"><div class="wrap">${crumbs([["Work", "/work/"], [col.name, `/work/${col.slug}/`], [w.name]])}
  <h1 class="xl">${esc(w.name)}.</h1>
  <div class="case__intro"><p class="lead">${esc(w.line)}</p>
  <dl class="facts"><div><dt>Client</dt><dd>${esc(w.full || w.name)}</dd></div><div><dt>Sector</dt><dd>${esc(w.kind)}</dd></div><div><dt>Scope</dt><dd>${esc(w.scope.join(", "))}</dd></div><div><dt>Status</dt><dd>${esc(w.status)}</dd></div></dl></div>
</div></header>
${hero}
<div class="wrap case__words"><section aria-labelledby="brief"><h2 class="title" id="brief">The brief.</h2><p>${esc(w.brief)}</p></section><section aria-labelledby="approach"><h2 class="title" id="approach">What we did.</h2><p>${esc(w.approach)}</p></section></div>
<div class="story">${story.map(block).join("\n")}</div>
<div class="wrap case__end"><section aria-labelledby="made"><h2 class="title" id="made">What we made.</h2><ul class="plainlist" role="list">${w.deliverables.map((d) => `<li>${esc(d)}</li>`).join("")}</ul></section>
<section aria-labelledby="more"><h2 class="title" id="more">Go further.</h2><ul class="plainlist" role="list">${w.links.map((l) => `<li>${out(l.url, l.label)}</li>`).join("")}${w.services.map(serviceBySlug).map((s) => `<li><a class="link" href="${serviceHref(s)}">${esc(s.name)}</a></li>`).join("")}<li><a class="link" href="/contact/?service=${w.services[0]}">Start something like this</a></li></ul></section></div>
</article>
<a class="next${light(groundOf(next)) ? " next--light" : ""}" style="--stage:${groundOf(next)}" href="${caseHref(next)}"><span class="wrap next__text"><span>Next project</span><span class="xl">${esc(next.name)}.</span></span></a>`,
  };
});

/* --------------------------------------------------------- Collections */
const collectionNav = (type) => `<nav class="collections" aria-label="Collections"><ul role="list"><li><a class="link" href="/work/">All work</a></li>${collections.map((c) => `<li><a class="link" href="/work/${c.slug}/"${c.type === type ? ' aria-current="page"' : ""}>${esc(c.name)}</a></li>`).join("")}</ul></nav>`;
const colTop = (type, h1, lead) => `<section class="top"><div class="wrap">${crumbs([["Work", "/work/"], [typeName(type)]])}<h1 class="xl">${h1}</h1><p class="lead top__lead">${lead}</p></div></section>`;

const socialReels = [
  { film: "melukote/dosa-reel", title: "From batter to plate, Melukote Cafe", alt: "Reel: a masala dosa made from start to finish" },
  { film: "tesorio/last-slice", title: "The last slice, Tesorio", alt: "Reel: hands compete for the last slice of pizza" },
  { film: "nook-43/brownie-reel", title: "Gone, Nook 43", alt: "Reel: a walnut brownie disappears bite by bite" },
  { film: "tesorio/kombucha", title: "Kombucha, three ways, Tesorio", alt: "Reel: three kombucha bottles on a wooden bar" },
];
const socialPosts = [["tesorio/post-garden", "Tesorio post: Pull up a chair, showing the garden tables"], ["quarter-stories/poster-2027", "New Year poster for Quarter Stories"], ["nook-43/ig-corner", "Nook 43 post: It started with a corner"], ["tesorio/poster-cupcake", "Christmas poster for Tesorio: a cupcake with a gift tag"], ["nook-43/poster-latte", "Nook 43 poster: a latte"], ["tesorio/post-oven", "Tesorio post: Brick by brick, showing the domed oven"], ["tesorio/poster-goat", "Pizza poster for Tesorio in yellow and red"], ["quarter-stories/poster-ribbon", "Christmas poster for Quarter Stories: a gold ribbon tree"]];
const earlier = {
  svojas: { text: "Jewellery needs to be seen up close, then worn and styled. We planned the content around the pieces and the occasions people buy for, with a path from the post to the store.", links: [["Svojas on Instagram", "https://www.instagram.com/svojas.co/"], ["Visit the store", "https://www.svojasshop.in/"], ["Star drop earrings post", "https://www.instagram.com/p/DcwOC1VHWZV/"], ["Wooden bangles post", "https://www.instagram.com/p/DdG6EGZmhNI/"], ["Layered necklaces post", "https://www.instagram.com/p/DdJ_PBvgWX4/"]] },
  "iconic-bengaluru": { text: "A content collaboration with a Bengaluru discovery page, featuring local places, food and city life.", links: [["Iconic Bengaluru on Instagram", "https://www.instagram.com/iconicbengaluru/"]] },
  "the-shallot-kitchen": { text: "A collaboration on food content with The Shallot Kitchen, a Bengaluru restaurant.", links: [["The Shallot Kitchen on Instagram", "https://www.instagram.com/the_shallot_kitchen/"]] },
};
const social = {
  path: "/work/social-campaigns/", file: "work/social-campaigns/index.html", name: "Social & Campaigns", og: "social-campaigns", parent: "/work/", collection: true,
  title: "Social Media and Campaign Work | ARC Labs Bengaluru",
  description: "Reels, posts and campaigns by ARC Labs for Melukote Cafe, Tesorio, Nook 43 and Quarter Stories, with earlier work for Svojas, Iconic Bengaluru and The Shallot Kitchen.",
  body: `${colTop("social", "Content built to be seen.", "Reels, posts and campaigns for places people actually go.")}
<section class="section section--first" aria-labelledby="posts-title"><div class="wrap">${collectionNav("social")}<h2 class="vh" id="posts-title">Posts and posters</h2><div class="wallgrid">${socialPosts.map(([s, a]) => pic(s, { alt: a, sizes: "(min-width:900px) 25vw, 50vw" })).join("")}</div><p class="caption">Posts and posters for Tesorio, Nook 43 and Quarter Stories. Food in posters is styled artwork.</p></div></section>
<section class="section flip" id="brands" aria-labelledby="brands-title"><div class="wrap"><h2 class="l" id="brands-title">Current clients.</h2><div class="tiles">${["melukote-cafe", "tesorio", "nook-43", "quarter-stories"].map((s) => tile(bySlug(s))).join("")}</div></div></section>
<section class="section" id="reels" aria-labelledby="reels-title"><div class="wrap"><h2 class="l" id="reels-title">Reels.</h2><div class="reels reels--grid">${socialReels.map(reel).join("")}</div><p class="caption">Shown without sound.</p></div></section>
<section class="section section--tight" aria-labelledby="earlier-title"><div class="wrap"><h2 class="l" id="earlier-title">Earlier work and collaborations.</h2>
${records.filter((r) => r.types.includes("social")).map((r) => `<article class="earlier" id="${r.slug}"><div class="earlier__media"><img src="${r.image.src}" alt="${esc(r.image.alt)}" width="${r.image.w}" height="${r.image.h}" loading="lazy" decoding="async"></div><div><h3 class="title">${esc(r.name)}</h3><p class="muted">${esc(r.kind)}</p><p>${earlier[r.slug].text}</p><ul class="plainlist" role="list">${earlier[r.slug].links.map(([l, u]) => `<li>${out(u, l)}</li>`).join("")}</ul></div></article>`).join("\n")}
</div></section>
<section class="section section--tight" aria-labelledby="related-title"><div class="wrap"><h2 class="vh" id="related-title">Related services</h2><ul class="sectors" role="list">
<li id="campaigns"><a href="/creators-rush/"><span class="expert__name">Creators and communities</span><span class="expert__line">Launches, events and offers that go beyond your own page.</span>${arrow}</a></li>
<li id="seo"><a href="/services/google-setup-seo/"><span class="expert__name">Google and search</span><span class="expert__line">Your listing, your website and the facts, all agreeing.</span>${arrow}</a></li>
<li id="going-online"><a href="/services/#going-online"><span class="expert__name">Going online</span><span class="expert__line">Brand, store and launch, in the right order.</span>${arrow}</a></li></ul></div></section>
${closing()}`,
};

const shots = [
  ["food menu", "tesorio/pepperoni", "Pepperoni pizza on a wooden board, Tesorio"], ["food", "melukote/cone-dosa", "Cone dosa on a banana leaf, Melukote Cafe"], ["interior", "nook-43/long-table", "The long room at Nook 43 at night"], ["food menu", "tesorio/berry-mint", "Berry drink with mint, Tesorio"],
  ["food menu", "tesorio/coffee", "Patterned cappuccino, Tesorio"], ["interior", "nook-43/mural", "Mosaic mural, Nook 43"], ["food", "melukote/leaf-meal", "Banana leaf meal, Melukote Cafe"], ["food menu", "tesorio/burrata", "Burrata salad in the garden, Tesorio"],
  ["interior", "quarter-stories/whiskypedia", "The bar at Quarter Stories"], ["food menu", "tesorio/brownie", "Brownie and ice cream, Tesorio"], ["food menu", "nook-43/croissant", "Benne masala croissant, Nook 43"], ["food menu", "tesorio/kiwi", "Kiwi cooler in the garden, Tesorio"],
  ["interior", "nook-43/bar-lamps", "Bar and lamps, Nook 43"], ["food menu", "tesorio/mushroom", "Mushroom pizza, Tesorio"], ["food", "melukote/gobi", "Fried starter on a leaf plate, Melukote Cafe"], ["food menu", "tesorio/cheesecake", "Cheesecake with berry sauce, Tesorio"],
  ["food menu", "nook-43/tres-leches", "Rose milk tres leches, Nook 43"], ["food menu", "tesorio/cannelloni", "Baked cannelloni, Tesorio"], ["food", "quarter-stories/spread", "A full table at Quarter Stories"], ["food menu", "tesorio/iced-tea", "Iced tea with lemon, Tesorio"],
  ["food menu", "tesorio/skewers", "Grilled skewers, Tesorio"], ["food", "nook-43/latte-cream", "Latte with coffee beans, Nook 43"], ["food menu", "tesorio/cucumber", "Green cooler with a spiced rim, Tesorio"], ["food menu", "melukote/coffee-cup", "Filter coffee, Melukote Cafe"],
  ["food menu", "tesorio/cream-tart", "Cream dessert on a golden sauce, Tesorio"], ["food menu", "tesorio/bruschetta", "Bruschetta with two dips, Tesorio"], ["food menu", "tesorio/rose-latte", "Latte art and coffee beans, Tesorio"],
];
const photo = {
  path: "/work/photography-film/", file: "work/photography-film/index.html", name: "Photography & Film", og: "photography-film", parent: "/work/", collection: true, scripts: ["gallery"],
  title: "Food, Interior and Campaign Photography and Film | ARC Labs",
  description: "Food and drink photography, menu shoots, interiors, campaign films and reels by ARC Labs in Bengaluru. Shot on location for cafes, bars and restaurants.",
  body: `${colTop("photo", "Shot where it happens.", "Food, spaces and films, made on location in Bengaluru.")}
<section class="section section--first" aria-label="Gallery"><div class="wrap">${collectionNav("photo")}
  <div class="filters" data-gallery-filters hidden><div role="group" aria-label="Filter photographs"><button type="button" data-kind="" aria-pressed="true">All</button><button type="button" data-kind="food" aria-pressed="false">Food &amp; drink</button><button type="button" data-kind="menu" aria-pressed="false">Menu &amp; catalogue</button><button type="button" data-kind="interior" aria-pressed="false">Interiors</button></div></div>
  <div class="gallery" data-gallery>${shots.map(([k, s, a]) => `<a class="shot${stills[s].w > stills[s].h ? " shot--wide" : ""}" href="/media/work/${s}-${stills[s].widths.at(-1)}.webp" data-kinds="${k}" data-shot>${pic(s, { alt: a, sizes: "(min-width:1100px) 25vw, (min-width:600px) 33vw, 50vw" })}</a>`).join("")}</div>
</div></section>
<span id="reels" class="anchor"></span><section class="section flip" id="films" aria-labelledby="films-title"><div class="wrap"><h2 class="l" id="films-title">Campaign films.</h2><div class="filmrow">${reel({ film: "tesorio/bocca", title: "The table, Tesorio", alt: "Film: a table at Tesorio fills with pasta and pizza" })}<div class="reels" style="--n:2">${reel({ film: "melukote/leaf-reel", title: "The leaf meal, Melukote Cafe", alt: "Reel: a banana leaf meal being served and eaten" })}${reel({ film: "nook-43/table-reel", title: "The table fills up, Nook 43", alt: "Reel: plates and drinks appear on a cafe table" })}</div></div><p class="caption">Shown without sound.</p></div></section>
<dialog class="viewer" data-viewer aria-label="Photograph"><div class="viewer__bar"><p data-viewer-title></p><button class="btn btn--sm btn--ghost" type="button" data-viewer-close>Close</button></div><div class="viewer__stage"><img src="${blank}" alt="" data-viewer-img width="1600" height="1200"></div><div class="viewer__bar"><button class="btn btn--sm btn--ghost" type="button" data-viewer-prev>Previous</button><span data-viewer-count></span><button class="btn btn--sm btn--ghost" type="button" data-viewer-next>Next</button></div></dialog>
${closing({ line: "Tell us what needs shooting, and where.", href: "/contact/?service=photography-film", label: "Plan a shoot" })}`,
};

const digitalList = ["the-possah", "velmont", "zingara", "lmf", "fitness-garage", "assetly", "nuanse", "aivora-india"].map(bySlug);
const digital = {
  path: "/work/digital-experiences/", file: "work/digital-experiences/index.html", name: "Digital Experiences", og: "digital-experiences", parent: "/work/", collection: true,
  title: "Website and E-commerce Design Work | ARC Labs Bengaluru",
  description: "Websites and online stores by ARC Labs: The Possah, Velmont Design, Zingara, Fitness Garage, Assetly, NUANSE Studio and Aivora India, plus LMF in progress.",
  body: `${colTop("digital", "Digital experiences built around real businesses.", "Every screen here is a real project. Visit the live ones and see for yourself.")}
<section class="section section--first" id="web-projects" aria-label="Projects"><div class="wrap">${collectionNav("digital")}
${digitalList.map((w) => `<article class="screenrow" id="file-${w.slug}"><div class="screenrow__media" style="--stage:${w.ground || "#0d0d0e"}">${pic(w.cover.still, { alt: w.cover.alt, sizes: "(min-width:900px) 55vw, 100vw" })}${pic(`${w.slug}/${w.slug === "lmf" ? "home-mobile" : "mobile"}`, { alt: `${w.name} on a phone`, sizes: "14vw" })}</div>
<div class="screenrow__text"><h2 class="title"><a href="${caseHref(w)}">${esc(w.name)}</a>${status(w.status)}</h2><p class="muted">${esc(w.kind)}</p><p>${esc(w.brief)}</p>${chips(w.scope)}<p class="screenrow__links"><a class="link" href="${caseHref(w)}">Read about ${esc(w.name)}</a>${w.links.map((l) => out(l.url, l.label)).join("")}</p></div></article>`).join("\n")}
</div></section>
${closing({ href: "/contact/?service=web-technology" })}`,
};

const brand = {
  path: "/work/brand-identity/", file: "work/brand-identity/index.html", name: "Brand Identity", og: "brand-identity", parent: "/work/", collection: true, css: ["exhibits"], scripts: ["brand-kits", "logos"],
  title: "Brand Identity and Logo Design Work | ARC Labs Bengaluru",
  description: "Brand identity by ARC Labs: the full Cub & Co and SanDune systems, ten logo marks, and menu and campaign design for Nook 43, Tesorio and LMF.",
  body: `${colTop("brand", "Small marks. Whole identities.", "Two complete systems, ten marks and the menus, packs and posters that carry them.")}
<section class="section section--first" aria-label="In this collection"><div class="wrap">${collectionNav("brand")}
<div class="tiles">${records.filter((r) => r.types.includes("brand")).map((r) => recordTile({ ...r, href: `#${r.slug}` }, { span: 6, level: 2 })).join("")}</div></div></section>
${exhibits}
<section class="section" aria-labelledby="venues-title"><div class="wrap"><h2 class="l" id="venues-title">Brands we help run.</h2><p class="lead">For these clients we design the menus, guidelines and campaigns around a mark they already own or are building with us.</p>
<div class="tiles">${[["quarter-stories", "quarter-stories/crest", "The Quarter Stories crest on its maroon fan pattern", 7, "7/5"], ["nook-43", "nook-43/menu-day-evening", "Evening menu designs for Nook 43 on a rust check", 5, "1/1"], ["tesorio", "tesorio/dictionary-kannada", "A Tesorio dictionary post in Kannada", 5, "1/1"], ["lmf", "lmf/board", "LMF brand board", 7, "7/5"]].map(([s, still, alt, span, ratio]) => tile(bySlug(s), { span, ratio, cover: { still, alt } })).join("")}</div></div></section>
<section class="section flip" id="logos" aria-labelledby="logos-title"><div class="wrap"><h2 class="l" id="logos-title">Ten marks.</h2>
<div class="marks">${logos.map((l) => `<figure class="mark" id="mark-${l.slug}"><a href="/assets/logos/${l.slug}.webp" style="background:${l.bg}" data-mark aria-label="View the ${esc(l.name)} logo"><img src="/assets/logos/${l.slug}.webp" width="${l.width}" height="${l.height}" alt="${esc(l.name)} logo" loading="lazy" decoding="async"></a><figcaption>${esc(l.name)}</figcaption></figure>`).join("")}</div></div></section>
<dialog class="viewer" data-mark-viewer aria-label="Logo"><div class="viewer__bar"><p data-mark-title></p><button class="btn btn--sm btn--ghost" type="button" data-mark-close>Close</button></div><div class="viewer__stage" data-mark-stage><img src="${blank}" alt="" width="500" height="500"></div><div class="viewer__bar"><button class="btn btn--sm btn--ghost" type="button" data-mark-prev>Previous</button><span data-mark-count></span><button class="btn btn--sm btn--ghost" type="button" data-mark-next>Next</button></div></dialog>
${closing({ href: "/contact/?service=branding-creative-design" })}`,
};

/* ------------------------------------------------------------ Services */
const online = [["Agree the order", "What needs doing first, and by when."], ["One brand everywhere", "Logo, website, Instagram and Google, all matching."], ["Take orders", "Online store, bookings or WhatsApp, whichever suits how you sell."], ["Tell people", "Search, social, creators and local communities."], ["Launch, then look", "See what worked and decide what comes next."]];
const servicesPage = {
  path: "/services/", file: "services/index.html", name: "Services", og: "services", scripts: ["home"],
  title: "Marketing, Branding, Film and Web Services in Bengaluru | ARC Labs",
  description: "Seven services from one Bengaluru team: social media marketing, creators, performance marketing, Google and SEO, photography and film, branding, and web and technology.",
  body: `<section class="top"><div class="wrap"><h1 class="xl">Everything your brand needs to move forward.</h1></div></section>
<section class="section section--first" aria-labelledby="seven"><div class="wrap"><h2 class="vh" id="seven">Seven services</h2>${serviceRows()}</div></section>
<section class="section flip" aria-labelledby="ways"><div class="wrap"><h2 class="l" id="ways">Three ways to work with us.</h2><dl class="ways"><div><dt class="title">Project</dt><dd>One thing with a clear end: a website, an identity, a shoot.</dd></div><div><dt class="title">Ongoing</dt><dd>A monthly rhythm for social, search, content or upkeep.</dd></div><div><dt class="title">Campaign</dt><dd>A launch, a season or an offer, planned around a date.</dd></div></dl></div></section>
<section class="section" id="elements" aria-labelledby="outcomes-title"><div class="wrap"><div class="head"><h2 class="l" id="outcomes-title">Not sure what<br>to ask for?</h2><p class="lead">Start with what you want to change.</p></div>
<div class="outcomes">${outcomes.map((o) => `<article class="outcome" id="${o.slug}" data-service-element="${o.slug}"><h3 class="title">${esc(o.name)}.</h3><p>${esc(o.need)}</p><ul class="plainlist" role="list">${o.capabilities.map((c) => capabilities.find((x) => x.slug === c)).map((c) => `<li><a href="#${c.slug}">${esc(c.name)}</a></li>`).join("")}</ul><p><a class="link" href="/contact/?element=${o.slug}">Talk about this</a></p></article>`).join("")}</div></div></section>
<section class="section section--tight" id="capabilities" aria-labelledby="cap-title"><div class="wrap"><h2 class="title" id="cap-title">Looking for one specific thing?</h2><div class="caps">${capabilities.map((c) => `<details id="${c.slug}" data-capability="${c.slug}"><summary><span>${esc(c.name)}</span></summary><div><p>${esc(c.line)}</p><p class="muted">Can include ${esc(c.includes.slice(0, -1).join(", "))} and ${esc(c.includes.at(-1))}.</p><p><a class="link" href="${serviceHref(serviceBySlug(c.service))}">Part of ${esc(serviceBySlug(c.service).name)}</a> <a class="link" href="/contact/?need=${c.slug}">Ask about it</a></p></div></details>`).join("")}</div></div></section>
<section class="section flip" id="going-online" aria-labelledby="online-title"><div class="wrap"><h2 class="l" id="online-title">Going online for the first time.</h2><ol class="online" role="list">${online.map(([a, b]) => `<li><h3 class="title">${a}</h3><p>${b}</p></li>`).join("")}</ol></div></section>
${closing({ title: ["Tell us", "where you are."], line: "New idea or busy shop, a few sentences is plenty." }).replace(' flip"', '"')}`,
};
const seoExtra = `<section class="section flip" id="search" aria-labelledby="where-title"><div class="wrap"><h2 class="l" id="where-title">Where people look.</h2><dl class="ways"><div><dt class="title">On Google Maps</dt><dd>Your profile, your listing and your reviews. For most local businesses this is the first thing to get right.</dd></div><div><dt class="title">On your website</dt><dd>Pages that load quickly on a phone and answer what customers ask before they call.</dd></div><div><dt class="title">Across the web</dt><dd>Directories and trusted sites that agree on who you are and where to find you.</dd></div></dl></div></section>`;
const servicePages = services.filter((s) => !s.href).map((s) => ({
  path: serviceHref(s), file: `services/${s.slug}/index.html`, name: s.name, og: s.slug, parent: "/services/", service: s,
  title: `${s.name} in Bengaluru | ARC Labs`, description: `${s.line} ${s.name} by ARC Labs, a creative, marketing and technology agency in Bengaluru.`,
  body: `<header class="top"><div class="wrap">${crumbs([["Services", "/services/"], [s.name]])}<h1 class="xl">${esc(s.name)}.</h1><div class="case__intro"><p class="lead">${esc(s.line)}</p><p>${btn(`/contact/?service=${s.slug}`, "Ask about this")}</p></div></div></header>
${s.hero ? `<div class="case__hero case__hero--short">${pic(s.hero.still, { alt: s.hero.alt, eager: true, sizes: "100vw" })}</div>` : banner(s.slug)}
<section class="section" aria-labelledby="helps"><div class="wrap svc"><h2 class="title" id="helps">What it helps with.</h2><p class="lead">${esc(s.helps)}</p></div>
<div class="wrap svc"><h2 class="title">What you get.</h2><ul class="biglist" role="list">${s.deliverables.map((d) => `<li>${esc(d)}</li>`).join("")}</ul></div>
<div class="wrap svc"><h2 class="title">What we need from you.</h2><ul class="plainlist" role="list">${s.supply.map((d) => `<li>${esc(d)}</li>`).join("")}</ul></div>
<div class="wrap svc"><h2 class="title">How it runs.</h2><div><p>Usually ${s.engagement.map((e) => ({ Project: "a one-off project", Ongoing: "ongoing, month to month", Campaign: "a campaign with a date" })[e]).join(", or ")}. We agree the scope and cost before anything starts.</p>${s.note ? `<p class="muted">${esc(s.note)}</p>` : ""}</div></div></section>
${s.extra === "seo" ? seoExtra : ""}
<section class="section${s.extra ? "" : " flip"}" aria-labelledby="eg"><div class="wrap"><h2 class="l" id="eg">${s.examplesTitle || "See it in use."}</h2><div class="tiles">${s.examples.map(bySlug).map((w, i, a) => tile(w, { span: a.length === 1 ? 12 : a.length === 2 || a.length === 4 ? 6 : 4, ratio: "3/2", solo: a.length === 1 })).join("")}</div>${(s.more || []).map((m) => `<p class="tiles__more"><a class="link" href="${m.url}">${esc(m.label)}</a></p>`).join("")}</div></section>
${closing({ href: `/contact/?service=${s.slug}` }).replace(' flip"', s.extra ? ' flip"' : '"')}`,
}));

/* ------------------------------------------------------- Creators Rush */
const field = (id, label, { type = "text", auto = "", required = false, optional = false, area = false, hint = "", mode = "" } = {}) => {
  const d = [hint && `${id}-hint`, `${id}-err`].filter(Boolean).join(" ");
  const common = `id="${id}" name="${id.split("-").slice(1).join("_")}"${auto ? ` autocomplete="${auto}"` : ""}${mode ? ` inputmode="${mode}"` : ""}${required ? " required" : ""} aria-describedby="${d}"`;
  return `<div class="field"><label for="${id}">${label}${optional ? ' <span class="muted">(optional)</span>' : ""}</label>${area ? `<textarea ${common} rows="5"></textarea>` : `<input ${common} type="${type}">`}${hint ? `<p class="field__hint" id="${id}-hint">${hint}</p>` : ""}<p class="field__err" id="${id}-err" hidden></p></div>`;
};
const formTail = (id, label, note) => `<div class="form__hp" aria-hidden="true"><label for="${id}-gotcha">Leave this empty</label><input id="${id}-gotcha" name="_gotcha" type="text" tabindex="-1" autocomplete="off"></div><div data-turnstile></div><div class="form__foot"><button class="btn" type="submit">${label}</button><p class="form__status" data-form-status role="status"></p></div><p class="caption">${note} <a class="link" href="/privacy/">Privacy</a></p>`;
const done = (t, l) => `<div class="form__done" data-form-done tabindex="-1" hidden><p class="title">${t}</p><p>${l}</p></div>`;
const reach = `<fieldset class="pairfield"><legend>How can we reach you? <span class="muted">One is enough.</span></legend>`;
const faqs = [["How do you choose creators?", "We look at who follows them, what they usually post and whether they would plausibly walk into your business. Follower count comes after that."], ["How long does a campaign take?", "It depends on the number of creators and how quickly content is approved. We agree dates with you before anyone is booked."], ["Who owns the content?", "Usage is agreed in writing before the shoot: where you can post it, for how long, and whether it can run as an ad."], ["What does it cost?", "Creator fees, our fee and any ad spend are listed separately, so you can see what you are paying for."], ["Do we approve posts first?", "Yes. You see the content before it goes live. We check facts, prices and disclosure at the same time."], ["What do we get at the end?", "A report with every post, the numbers each platform shows, and what we would do differently."]];
const rush = {
  path: "/creators-rush/", file: "creators-rush/index.html", name: "Creators Rush", og: "creators", scripts: ["contact"], serviceNode: "creators-rush",
  title: "Creators Rush: Influencer and UGC Campaigns in Bengaluru | ARC Labs",
  description: "Creators Rush by ARC Labs plans and runs creator campaigns in Bengaluru: local creators, UGC and college communities, from shortlist and usage rights to the final report.",
  body: `<section class="top rushtop"><div class="rushtop__pattern" aria-hidden="true"></div><div class="wrap"><p class="rushtop__name">Creators Rush</p><h1 class="xl">Creators that connect brands with real people.</h1><div class="case__intro"><p class="lead">From the right creator to the right content, we plan and coordinate creator-led campaigns around your audience and goal.</p><div class="actions">${btn("#launch", "Launch a campaign")}${btn("#join", "Join as a creator", true)}</div></div></div></section>
<section class="section flip" id="formats" aria-labelledby="formats-title"><div class="wrap"><h2 class="l" id="formats-title">Three ways in.</h2>
<div class="formats"><article>${card("local")}<h3 class="title">Local creators.</h3><p>People from your part of the city visit, try it and say what they think to followers who live nearby.</p></article>
<article>${card("page", { soft: true })}<h3 class="title">Content for your page.</h3><p>Creators make the videos, you post them. Useful when you need steady, natural footage more than reach.</p></article>
<article>${card("campus")}<h3 class="title">Campus and community.</h3><p>Student pages, campus events, stalls and shared offers, for launches that need a crowd.</p></article></div></div></section>
<section class="section" aria-labelledby="run-title"><div class="wrap"><h2 class="l" id="run-title">How a campaign runs.</h2><ol class="online" role="list">${[["Brief and audience", "Who you want to reach and what they should do."], ["Shortlist and rights", "Creators who fit, with terms agreed up front."], ["Shoot and post", "We coordinate dates, places and people."], ["Approve and publish", "You sign off before anything goes live."], ["Report", "Every post, its numbers and what we learned."]].map(([a, b]) => `<li><h3 class="title">${a}</h3><p>${b}</p></li>`).join("")}</ol></div></section>
<section class="section section--tight" aria-labelledby="faq-title"><div class="wrap svc"><h2 class="title" id="faq-title">Good questions.</h2><div class="caps caps--one">${faqs.map(([q, a]) => `<details><summary><span>${q}</span></summary><div><p>${a}</p></div></details>`).join("")}</div></div></section>
<section class="section flip" id="launch" aria-labelledby="launch-title"><div class="wrap formgrid"><div><h2 class="l" id="launch-title">Launch a campaign.</h2><p>For brands. Tell us who you want in the room.</p></div><div>
<form class="form" data-form="brand" action="mailto:${contact.email}" method="post">${field("b-name", "Your name", { auto: "name", required: true })}${field("b-business", "Brand or business", { auto: "organization", required: true })}${reach}${field("b-email", "Email", { type: "email", auto: "email" })}${field("b-phone", "Phone or WhatsApp", { type: "tel", auto: "tel", mode: "tel" })}</fieldset>${field("b-audience", "Who and where", { hint: "For example, students around Kalyan Nagar" })}${field("b-goal", "What should happen?", { area: true })}${field("b-budget", "Budget", { optional: true })}${formTail("b", "Send campaign brief", "We use this only to reply to you.")}</form>${done("Thanks. We’ll be in touch.", "We read every brief ourselves.")}</div></div></section>
<section class="section" id="join" aria-labelledby="join-title"><div class="wrap formgrid"><div><h2 class="l" id="join-title">Join as a creator.</h2><p>For creators. We’ll contact you when a campaign fits. This is not a guarantee of work.</p></div><div>
<form class="form" data-form="creator" action="mailto:${contact.email}" method="post">${field("c-name", "Your name", { auto: "name", required: true })}${reach}${field("c-email", "Email", { type: "email", auto: "email" })}${field("c-phone", "Phone or WhatsApp", { type: "tel", auto: "tel", mode: "tel" })}</fieldset>${field("c-platform", "Main platform", { required: true, hint: "Instagram, YouTube or another" })}${field("c-profile", "Link to your profile", { type: "url", auto: "url", required: true, mode: "url", hint: "Start with https://" })}${field("c-niche", "What you make", { hint: "Food, fashion, college life, anything" })}${field("c-location", "Your area", { auto: "address-level2" })}${field("c-portfolio", "Portfolio link", { type: "url", optional: true, mode: "url" })}${formTail("c", "Send my details", "We keep creator details private and never publish the list.")}</form>${done("Thanks. We have your details.", "We’ll write when something fits.")}</div></div></section>`,
};

/* --------------------------------------------------------------- About */
const about = {
  path: "/about/", file: "about/index.html", name: "About", og: "about",
  title: "About ARC Labs | Creative, Marketing and Technology in Bengaluru",
  description: "ARC Labs is one Bengaluru team for brand, content, creators, marketing and technology, so you need fewer separate vendors. How we think and how we work.",
  body: `<section class="top"><div class="wrap"><h1 class="xl">One team. Creative, technical and growth-minded.</h1></div></section>
${banner("team")}
<section class="section" id="approach" aria-labelledby="why-title"><div class="wrap svc"><h2 class="title" id="why-title">Why we exist.</h2><div class="prose"><p class="lead">Most businesses end up with a designer, a page manager, a photographer, an ads person and a developer who have never spoken to each other.</p><p>ARC Labs is all of them in one conversation. The person planning your launch knows what the website will say. The person filming your kitchen knows which shots the menu needs. You explain your business once.</p><p>We work mostly with cafes, restaurants, shops, gyms and growing companies in Bengaluru. We start with what the business needs next, and only then decide what to make.</p></div></div></section>
<section class="section flip" aria-labelledby="mark-title"><div class="wrap markstory"><div class="markstory__art">${logoMotion.replace("<svg ", '<svg role="img" aria-label="The ARC mark: two points joined by an arc, with a third point resting on top" ').replace(/#F1EEE5/g, "currentColor")}</div><div><h2 class="l" id="mark-title">The mark is the method.</h2><p>Three points and one curve. The two at the base are Design and Build, and they hold everything up. The arc is the work that joins them. The point on top is Grow, the part that lifts off.</p></div></div></section>
${process()}
<section class="section section--tight" aria-labelledby="sectors-title"><div class="wrap"><h2 class="title" id="sectors-title">Who we work with.</h2><ul class="sectors" role="list">${sectors.map((s) => `<li><a href="/work/?sector=${s.key}"><span class="expert__name">${s.name}</span><span class="expert__line">${s.line}</span>${arrow}</a></li>`).join("")}</ul></div></section>
${closing()}`,
};

/* ------------------------------------------------------------- Contact */
const contactPage = {
  path: "/contact/", file: "contact/index.html", name: "Contact", og: "contact", scripts: ["contact"],
  title: "Contact ARC Labs | Start a Project in Bengaluru",
  description: "Tell ARC Labs what you're building. Email hello@arclabs.live, WhatsApp or call +91 80885 06783, or send a short brief.",
  body: `<section class="top"><div class="wrap"><h1 class="xl">Tell us what you’re building.</h1></div></section>
<section class="section section--first" aria-label="Contact"><div class="wrap formgrid formgrid--contact"><div class="direct">
  <a href="${contact.whatsapp}" target="_blank" rel="noopener" data-track="whatsapp"><span>WhatsApp</span><strong>+91&nbsp;80885&nbsp;06783</strong><span class="vh"> (opens in a new tab)</span></a>
  <a href="mailto:${contact.email}"><span>Email</span><strong>${contact.email}</strong></a>
  <a href="tel:${contact.phoneE164}"><span>Call</span><strong>+91&nbsp;80885&nbsp;06783</strong></a>
  <p class="muted">Are you a creator? <a class="link" href="/creators-rush/#join">Join Creators Rush</a> instead.</p></div>
  <div><form class="form" data-form="project" action="mailto:${contact.email}" method="post">
  <p class="form__about" data-form-about hidden></p>
  ${field("p-name", "Your name", { auto: "name", required: true })}${field("p-business", "Business or brand", { auto: "organization" })}
  ${reach}${field("p-email", "Email", { type: "email", auto: "email" })}${field("p-phone", "Phone or WhatsApp", { type: "tel", auto: "tel", mode: "tel" })}</fieldset>
  <fieldset class="picks"><legend>What do you need? <span class="muted">Pick any, or none.</span></legend>${services.map((s) => `<label><input type="checkbox" name="service" value="${s.slug}"><span>${esc(s.name)}</span></label>`).join("")}</fieldset>
  ${field("p-message", "Tell us a little more", { area: true, required: true, hint: "What the business does, what you want, and any date we should know about." })}
  ${field("p-budget", "Budget", { optional: true, hint: "A rough range helps us suggest the right size of project." })}
  ${formTail("p", "Send", "We use this only to reply to you.")}</form>${done("Thanks. We’ll be in touch.", "We read every message ourselves.")}</div></div></section>`,
};

/* ------------------------------------------------------------- Privacy */
const privacy = {
  path: "/privacy/", file: "privacy/index.html", name: "Privacy", og: "home",
  title: "Privacy | ARC Labs", description: "What the ARC Labs website collects when you visit or send a form, why we collect it, and how to have it deleted.",
  body: `<section class="top"><div class="wrap"><h1 class="xl">Privacy.</h1><p class="lead top__lead">What this website collects, why, and what we do with it.</p></div></section>
<section class="section section--first" aria-label="Privacy details"><div class="wrap prose">
<h2 class="title">Who we are</h2><p>ARC Labs is a creative, marketing and technology agency in Bengaluru. You can reach us at <a class="link" href="mailto:${contact.email}">${contact.email}</a> or <a class="link" href="tel:${contact.phoneE164}">+91&nbsp;80885&nbsp;06783</a>.</p>
<h2 class="title">What you send us</h2><p>When you use the project or campaign form, we receive what you type: your name, business, email or phone number, the services you pick, your budget if you give one, and your message. We use it to reply to you and to talk about your project.</p><p>When you join as a creator, we receive your name, contact details, platform, profile link, what you make, your area and any portfolio link. We use it to contact you about campaigns that may fit. We don’t publish the list. We ask before sharing your contact details with a brand.</p><p>Depending on how the site is set up, a form either opens your own email app or is delivered to our inbox by Formspree. A spam check from Cloudflare Turnstile may run when you submit.</p>
<h2 class="title">Analytics</h2><p>If you allow it, we use Google Analytics to see which pages are visited and which parts of the site are used, such as opening a project or tapping WhatsApp. What you type in a form is never included. We don’t use it for advertising. If you decline, it isn’t loaded. You can change your choice with “Cookie settings” in the footer.</p>
<h2 class="title">Films and links</h2><p>Photographs and films on this site are served by us. We don’t embed Instagram posts or other websites. Links to Instagram, WhatsApp and client websites open those services, and their own privacy policies apply there.</p>
<h2 class="title">What your browser keeps</h2><ul><li>Your theme choice, Cream or Ink.</li><li>Your analytics choice, so we don’t ask again.</li></ul><p>These stay in your browser and are never sent to us. Your motion choice applies to the current page and isn’t saved.</p>
<h2 class="title">Keeping and deleting</h2><p>We keep enquiries and creator details for as long as we need them to respond and to work with you. Email us and we will delete what you sent.</p>
<p class="caption">Last updated December 2026.</p></div></section>`,
};
const notFound = {
  path: "/404", file: "404.html", name: "Not found", og: "home", noindex: true,
  title: "Page not found | ARC Labs", description: "This page does not exist. Go to the ARC Labs home page or see our work.",
  body: `<section class="top nf"><div class="wrap"><h1 class="xl">This page didn’t land.</h1><p class="lead top__lead">The link may be old, or it may have a typo.</p><div class="actions">${btn("/", "Go home")}${btn("/work/", "See our work", true)}</div></div></section>`,
};

export const pages = [home, hub, social, photo, digital, brand, ...projectPages, servicesPage, ...servicePages, rush, about, contactPage, privacy, notFound];
/* Old addresses. Vercel answers with a 308 (vercel.json); these files are the fallback on any other host. */
export const moved = { "/lab/": "/work/", "/lab/websites/": "/work/digital-experiences/", "/lab/logos/": "/work/brand-identity/", "/lab/brand-kits/": "/work/brand-identity/", "/lab/digital-growth/": "/work/social-campaigns/", "/elements/": "/services/" };
