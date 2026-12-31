// Share images: the headline above, ARC art seen through the ARC curve below.
// A client page shares its own cover: the client's logo, colours and pattern.
// Dev only. Writes assets/og/<name>.jpg (1200×630). Usage: npm run og [name]
import { mkdir } from "node:fs/promises";
import { start } from "./qa/lib.mjs";
import { work } from "../data/work.js";
import { services } from "../data/services.js";
import { stills } from "../data/media.js";
import { art, brandCover } from "./site/cards.mjs";

const big = (k) => `/media/work/${k}-${stills[k].widths.at(-1)}.webp`;
/* General pages and services use ARC art; only a project's own page shows its brand. */
const cards = {
  home: ["Design. Build. Grow.", null, "rings"], work: ["Work that moves brands forward.", null, "branding-creative-design"],
  services: ["Everything your brand needs.", null, "social-media-marketing"], creators: ["Creators Rush.", null, "creators-rush"],
  about: ["One team.", null, "team"], contact: ["Tell us what you’re building.", null, "google-setup-seo"],
  "social-campaigns": ["Content built to be seen.", null, "social-media-marketing"], "photography-film": ["Shot where it happens.", big("tesorio/table-wide")],
  "digital-experiences": ["Digital experiences.", null, "web-technology"], "brand-identity": ["Small marks. Whole identities.", null, "branding-creative-design"],
  ...Object.fromEntries(work.map((w) => [w.slug, [w.name, null, null, w.slug]])),
  // The photography service shares its name with the collection; that card is used for both.
  ...Object.fromEntries(services.filter((s) => !s.href && !s.hero).map((s) => [s.slug, [`${s.name}.`, null, s.slug]])),
};
const only = process.argv[2];
const { browser, base, stop } = await start(4393);
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(`${base}/robots.txt`);
await mkdir("assets/og", { recursive: true });
/* The lockup sits on an ARC strip, so the card reads as ARC Labs work for this client. */
const clientCard = (name, slug) => `<!doctype html><html data-theme="dark"><link rel="stylesheet" href="${base}/css/styles.css"><style>
body{width:1200px;height:630px;overflow:hidden;background:#17181A}.brand__cover{height:534px;margin:0}.brand__cover::after{display:none!important}
.brand__cover>*,.brand__cover>.brand__crest{height:534px}.brand__crest img{transform:none;-webkit-mask-image:none;mask-image:none}.brand__cover img.cc__logo{margin-top:0}
.foot{height:96px;display:flex;align-items:center;justify-content:space-between;padding:0 48px;color:#F1EEE5;font:600 30px/1 "Inter Tight",Arial,sans-serif;letter-spacing:-.02em}.foot svg{width:176px;height:43px}
</style><div class="brand__cover">${brandCover(slug)}</div><div class="foot"><span>${name}</span><svg viewBox="0 0 1730.36 420"><use href="${base}/assets/brand/arc.svg#lockup"/></svg></div>`;
for (const [name, [title, img, art_, client]] of Object.entries(cards)) {
  if (only && only !== name) continue;
  if (client) {
    await page.setContent(clientCard(title, client), { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `assets/og/${name}.jpg`, type: "jpeg", quality: 86 });
    continue;
  }
  await page.setContent(`<!doctype html><style>
@font-face{font-family:T;src:url(${base}/assets/fonts/inter-tight-800.woff2)}
*{margin:0}body{width:1200px;height:630px;background:#17181A;color:#F1EEE5;position:relative;overflow:hidden}
h1{position:absolute;left:56px;top:104px;font:800 132px/1 T;letter-spacing:-.055em;white-space:nowrap;transform-origin:0 0}
svg.l{position:absolute;left:60px;top:44px;width:150px;height:36px;color:#F1EEE5}
.p{position:absolute;left:0;right:0;top:262px;height:368px;clip-path:url(#c)}.p img{width:100%;height:100%;object-fit:cover}.p{background:#F1EEE5;color:#17181A;--cut:#F1EEE5}.art{width:100%;height:100%}.art--team{overflow:visible;transform:scale(.74);transform-origin:50% 100%}.art .art__cut{fill:var(--cut)}.art__line{stroke:currentColor}.art__ink .art__line{stroke:var(--cut)}.art__word{font-family:T;letter-spacing:-.03em}.art--branding-creative-design,.art--social-media-marketing,.art--performance-marketing{transform:scale(.72);transform-origin:50% 100%}
</style><svg width="0" height="0" style="position:absolute"><clipPath id="c" clipPathUnits="objectBoundingBox"><path d="M0 1C.151 .402 .317 0 .5 0S.849 .402 1 1Z"/></clipPath></svg>
<svg class="l" viewBox="0 0 1730.36 420"><use href="${base}/assets/brand/arc.svg#lockup"/></svg><h1>${title.replace(/&/g, "&amp;")}</h1><div class="p">${img ? `<img src="${base}${img}">` : art(art_, 1200, 368).replace('class="art"', `class="art art--${art_}"`)}</div>`, { waitUntil: "networkidle" });
  await page.evaluate(async () => { await document.fonts.ready; const h = document.querySelector("h1"); h.style.fontSize = `${Math.min(132, 132 * 1088 / h.scrollWidth)}px`; });
  await page.screenshot({ path: `assets/og/${name}.jpg`, type: "jpeg", quality: 86 });
}
console.log(only || `${Object.keys(cards).length} share images`);
await stop();
