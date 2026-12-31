// Titles, descriptions and share previews: present, unique and pointing at real files.
import { readFile } from "node:fs/promises";
import sharp from "sharp";
import { pages } from "../site/pages.mjs";
import { config } from "../../js/config.js";
const get = (h, k) => (h.match(new RegExp(`<meta (?:property|name)="${k}" content="([^"]*)"`)) || [])[1];
const seen = new Set(); let bad = 0;
const fail = (m) => { bad++; console.log(`FAIL ${m}`); };
for (const p of pages) {
  const h = await readFile(p.file, "utf8"), title = h.match(/<title>([^<]+)/)[1].replace(/&amp;/g, "&"), desc = get(h, "description").replace(/&amp;/g, "&");
  for (const t of [title, desc]) { if (seen.has(t)) fail(`${p.path} repeats "${t}"`); seen.add(t); }
  if (title.length > 72) fail(`${p.path} title is ${title.length} characters`);
  if (!p.noindex && (desc.length < 70 || desc.length > 185)) fail(`${p.path} description is ${desc.length} characters`);
  if ((h.match(/<h1[\s>]/g) || []).length !== 1) fail(`${p.path} needs exactly one h1`);
  if (!h.includes(`<link rel="canonical" href="${config.siteUrl}${p.path}">`)) fail(`${p.path} canonical`);
  if (/<img(?![^>]* alt=)/.test(h)) fail(`${p.path} image without alt`);
  const m = await sharp(get(h, "og:image").replace(`${config.siteUrl}/`, "")).metadata().catch(() => ({}));
  if (m.width !== 1200 || m.height !== 630) fail(`${p.path} share image`);
  JSON.parse(h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
}
for (const f of ["favicon.ico", "favicon.svg", "apple-touch-icon.png", "site.webmanifest", "sitemap.xml", "robots.txt"]) await readFile(f).catch(() => fail(`missing ${f}`));
console.log(bad ? `${bad} problems` : `meta: ${pages.length} pages complete`);
process.exit(bad ? 1 : 0);
