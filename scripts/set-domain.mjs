// Moves the site to another address: config, robots.txt, then every page.
// Usage: node scripts/set-domain.mjs https://your-domain
import { readFile, writeFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
const next = (process.argv[2] || "").replace(/\/$/, "");
if (!/^https:\/\/[\w.-]+$/.test(next)) { console.error("Usage: node scripts/set-domain.mjs https://your-domain"); process.exit(1); }
const now = (await readFile("js/config.js", "utf8")).match(/siteUrl: "([^"]+)"/)[1];
for (const f of ["js/config.js", "robots.txt"]) await writeFile(f, (await readFile(f, "utf8")).split(now).join(next));
execFileSync("node", ["scripts/site/build.mjs"], { stdio: "inherit" });
console.log(`${now} to ${next}. Update the host redirects in vercel.json by hand.`);
