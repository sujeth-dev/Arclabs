// Writes the static site from /data and scripts/site. Dev only: the output is
// committed, so hosting still needs no build step. Usage: npm run build (or --check)
import { mkdir, writeFile, readFile } from "node:fs/promises";
import { dirname } from "node:path";
import sharp from "sharp";
import { config } from "../../js/config.js";
import { records } from "../../data/work.js";
import { page } from "./parts.mjs";
for (const r of records.filter((r) => r.image)) { const m = await sharp("." + r.image.src).metadata(); r.image.w = m.width; r.image.h = m.height; }
const { pages, moved } = await import("./pages.mjs");
const { graphFor } = await import("../seo.mjs");

const check = process.argv.includes("--check");
const save = async (file, text) => {
  if ((await readFile(file, "utf8").catch(() => "")).replace(/\r\n/g, "\n") !== text) { if (check) console.log(`Out of date: ${file}`); else { await mkdir(dirname(file), { recursive: true }); await writeFile(file, text); } return 1; }
  return 0;
};
let n = 0;
for (const p of pages) n += await save(p.file, page({ ...p, robots: p.noindex ? "noindex" : undefined, ld: graphFor(p) }));
for (const [from, to] of Object.entries(moved)) n += await save(`${from.slice(1)}index.html`, `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>This page has moved | ARC Labs</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${config.siteUrl}${to}">
<script>location.replace(${JSON.stringify(to)}+location.search+location.hash)</script>
</head>
<body>
<main><h1>This page has moved</h1><p><a href="${to}">Go to the new page</a></p></main>
</body>
</html>
`);
const today = new Date().toISOString().slice(0, 10), pr = (p) => p.path === "/" ? "1.0" : p.path === "/privacy/" ? "0.3" : /^\/(work|services)\/$/.test(p.path) ? "0.9" : "0.8";
const old = await readFile("sitemap.xml", "utf8").catch(() => "");
const date = n || !old.includes("/work/") ? today : (old.match(/<lastmod>([^<]+)/) || [0, today])[1];
await save("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.filter((p) => !p.noindex).map((p) => `  <url><loc>${config.siteUrl}${p.path}</loc><lastmod>${date}</lastmod><priority>${pr(p)}</priority></url>`).join("\n")}
</urlset>
`);
if (check && n) { console.log("Run npm run build."); process.exit(1); }
console.log(`${pages.length} pages, ${Object.keys(moved).length} moved addresses, ${n} files changed`);
