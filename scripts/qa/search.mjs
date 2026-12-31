// Search audit: sitemap, robots, crawlers, structured data, redirects. --live checks production.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { pages, graphFor } from "../seo.mjs";
import { config, contact } from "../../js/config.js";
import { indexNowKey } from "../search-config.mjs";
import { start } from "./lib.mjs";
const live = process.argv.includes("--live"), env = live ? null : await start(4373), base = live ? config.siteUrl : env.base;
const bots = ["Googlebot", "bingbot", "OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User"];
const get = async (path, ua = "Googlebot") => { const r = await fetch(base + path, { headers: { "User-Agent": ua }, signal: AbortSignal.timeout(20000) }); assert.equal(r.status, 200, `${ua} ${path}`); assert(!/noindex|nosnippet/i.test(r.headers.get("x-robots-tag") || ""), path); return r; };
try {
  const xml = await (await get("/sitemap.xml")).text();
  assert.deepEqual([...xml.matchAll(/<loc>([^<]+)/g)].map((m) => m[1]).sort(), pages.map((p) => config.siteUrl + p.path).sort());
  const robots = await (await get("/robots.txt")).text();
  assert(robots.includes(`Sitemap: ${config.siteUrl}/sitemap.xml`)); assert(!/^Disallow:\s*\S/m.test(robots));
  for (const b of bots) assert(new RegExp(`User-agent: ${b}\\s`, "i").test(robots), b);
  const nodes = new Map(), refs = new Set();
  const walk = (v) => { if (!v || typeof v !== "object") return; if (v["@id"]) { if (v["@type"]) nodes.set(v["@id"], v); else refs.add(v["@id"]); } Object.values(v).forEach(walk); };
  for (const p of pages) {
    const html = await (await get(p.path)).text();
    assert(html.includes(`<link rel="canonical" href="${config.siteUrl}${p.path}">`), p.path); assert(/<meta name="robots" content="index, follow/.test(html), p.path);
    for (const l of ["en-IN", "x-default"]) assert(html.includes(`hreflang="${l}" href="${config.siteUrl}${p.path}"`));
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    assert.deepEqual(graph, JSON.parse(JSON.stringify(graphFor(p))), `Structured data is out of date: ${p.path}. Run npm run build.`);
    const org = graph["@graph"][0]; assert.equal(org.email, contact.email); for (const k of ["review", "aggregateRating", "openingHours", "legalName"]) assert(!(k in org));
    walk(graph);
    await Promise.all(bots.slice(1).map((b) => get(p.path, b).then((r) => r.arrayBuffer())));
  }
  for (const r of refs) assert(nodes.has(r), `Unresolved ${r}`);
  assert.equal(new Set([...nodes.values()].filter((n) => n["@type"] === "Service").map((n) => n.name)).size, 7);
  for (const r of JSON.parse(await readFile("vercel.json", "utf8")).redirects.filter((x) => /^\/(lab|elements)/.test(x.source))) {
    const a = await fetch(`${base}${r.source}?need=websites`, { redirect: "manual" }); assert([301, 308].includes(a.status), r.source);
    const end = await fetch(`${base}${r.source}?need=websites`); assert.equal(end.url, `${base}${r.destination}?need=websites`); assert.equal(end.status, 200);
  }
  const miss = await fetch(`${base}/search-audit-missing/`); assert.equal(miss.status, 404); assert((await miss.text()).includes('content="noindex'));
  assert.equal((await (await get(`/${indexNowKey}.txt`)).text()).trim(), indexNowKey);
  if (live) for (const p of ["/", "/work/"]) { const r = await fetch(`https://www.arclabs.live${p}`, { redirect: "manual" }); assert([301, 308].includes(r.status)); }
  console.log(`search: ${pages.length} pages, ${bots.length} crawlers, ${nodes.size} linked entities, redirects and 404 pass (${live ? "live" : "local"})`);
} finally { await env?.stop(); }
