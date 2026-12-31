// Every internal link, file and #anchor resolves. Outside links are requested and reported.
// Usage: node scripts/qa/links.mjs [--internal]
import { readFile } from "node:fs/promises";
import { pages } from "../site/pages.mjs";
import { start } from "./lib.mjs";
const { base, stop } = await start(4388);
const ids = {}, inside = new Map(), outside = new Set();
for (const p of pages) {
  const h = await readFile(p.file, "utf8");
  ids[p.path] = new Set([...h.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
  for (const m of h.matchAll(/ (href|src|srcset|data-src|data-src-tall)="([^"]+)"/g)) for (const raw of (m[1] === "srcset" ? m[2].split(",") : [m[2]]).map((s) => s.trim().split(" ")[0].replace(/&amp;/g, "&"))) {
    if (/^(mailto|tel|data):/.test(raw)) continue;
    if (/^https?:/.test(raw)) { if (!raw.includes("//arclabs.live")) outside.add(raw); continue; }
    inside.set(raw.startsWith("#") ? p.path + raw : raw, p.path);
  }
  for (const m of h.matchAll(/url\((\/[^)]+)\)/g)) inside.set(m[1], p.path);
}
for (const f of ["css/styles.css", "css/exhibits.css"]) for (const m of (await readFile(f, "utf8")).matchAll(/url\("?(\/[^)"]+)"?\)/g)) inside.set(m[1], f);
let bad = 0;
for (const [link, from] of inside) {
  const [path, hash] = link.split("#"), url = path.split("?")[0];
  const r = await fetch(base + url, { redirect: "manual" }), s = r.status;
  await r.arrayBuffer(); // frees the connection for the next request
  if (!(s === 200 || (url === "/404" && s === 404)) || (hash && !url.includes(".svg") && !ids[url]?.has(hash))) { bad++; console.log(`FAIL ${link} on ${from}: ${s}`); }
}
console.log(`internal: ${inside.size} checked, ${bad} broken`);
await stop();
if (!process.argv.includes("--internal")) await Promise.all([...outside].map(async (u) => {
  const s = await fetch(u, { signal: AbortSignal.timeout(15000), headers: { "User-Agent": "Mozilla/5.0" } }).then((r) => r.status, (e) => e.cause?.code || e.name);
  console.log(`${s === 200 ? "ok  " : "look"} ${s} ${u}`);
}));
process.exit(bad ? 1 : 0);
