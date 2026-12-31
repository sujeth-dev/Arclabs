// Share images: the headline above, the work seen through the ARC curve below.
// Dev only. Writes assets/og/<name>.jpg (1200×630). Usage: npm run og [name]
import { mkdir } from "node:fs/promises";
import { start } from "./qa/lib.mjs";
import { work } from "../data/work.js";
import { services } from "../data/services.js";
import { stills } from "../data/media.js";
import { art } from "./site/cards.mjs";

const big = (k) => `/media/work/${k}-${stills[k].widths.at(-1)}.webp`;
/* General pages and services use ARC art; only a project's own page shows its media. */
const cards = {
  home: ["Design. Build. Grow.", null, "rings"], work: ["Work that moves brands forward.", null, "branding-creative-design"],
  services: ["Everything your brand needs.", null, "social-media-marketing"], creators: ["Creators Rush.", null, "campus"],
  about: ["One team.", null, "team"], contact: ["Tell us what you’re building.", null, "google-setup-seo"],
  "social-campaigns": ["Content built to be seen.", null, "social-media-marketing"], "photography-film": ["Shot where it happens.", big("tesorio/brownie-wide")],
  "digital-experiences": ["Digital experiences.", null, "web-technology"], "brand-identity": ["Small marks. Whole identities.", null, "branding-creative-design"],
  ...Object.fromEntries(work.map((w) => [w.slug, [`${w.name}.`, big((w.hero || w.cover).still)]])),
  // The photography service shares its name with the collection; that card is used for both.
  ...Object.fromEntries(services.filter((s) => !s.href && !s.hero).map((s) => [s.slug, [`${s.name}.`, null, s.slug === "performance-marketing" ? "rings" : s.slug]])),
};
const only = process.argv[2];
const { browser, base, stop } = await start(4393);
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(`${base}/robots.txt`);
await mkdir("assets/og", { recursive: true });
for (const [name, [title, img, art_]] of Object.entries(cards)) {
  if (only && only !== name) continue;
  await page.setContent(`<!doctype html><style>
@font-face{font-family:T;src:url(${base}/assets/fonts/inter-tight-800.woff2)}
*{margin:0}body{width:1200px;height:630px;background:#17181A;color:#F1EEE5;position:relative;overflow:hidden}
h1{position:absolute;left:56px;top:104px;font:800 132px/1 T;letter-spacing:-.055em;white-space:nowrap;transform-origin:0 0}
svg.l{position:absolute;left:60px;top:44px;width:150px;height:36px;color:#F1EEE5}
.p{position:absolute;left:0;right:0;top:262px;height:368px;clip-path:url(#c)}.p img{width:100%;height:100%;object-fit:cover}.p{background:#F1EEE5;color:#17181A;--cut:#F1EEE5}.art{width:100%;height:100%}.art--team{overflow:visible;transform:scale(.74);transform-origin:50% 100%}.art .art__cut{fill:var(--cut)}
</style><svg width="0" height="0" style="position:absolute"><clipPath id="c" clipPathUnits="objectBoundingBox"><path d="M0 1C.151 .402 .317 0 .5 0S.849 .402 1 1Z"/></clipPath></svg>
<svg class="l" viewBox="0 0 1730.36 420"><use href="${base}/assets/brand/arc.svg#lockup"/></svg><h1>${title.replace(/&/g, "&amp;")}</h1><div class="p">${img ? `<img src="${base}${img}">` : art(art_, 1200, 368).replace('class="art"', `class="art art--${art_}"`)}</div>`, { waitUntil: "networkidle" });
  await page.evaluate(async () => { await document.fonts.ready; const h = document.querySelector("h1"); h.style.fontSize = `${Math.min(132, 132 * 1088 / h.scrollWidth)}px`; });
  await page.screenshot({ path: `assets/og/${name}.jpg`, type: "jpeg", quality: 86 });
}
console.log(only || `${Object.keys(cards).length} share images`);
await stop();
