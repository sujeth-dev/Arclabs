// Every page at several widths in both themes: no errors, no sideways scroll, no broken images.
// Usage: node scripts/qa/pages.mjs [--shots]   (screenshots go to qa/redesign/, git-ignored)
import { mkdir } from "node:fs/promises";
import { PAGES, start, watch, overflow, forcePrefs } from "./lib.mjs";
const shots = process.argv.includes("--shots"), { browser, base, stop } = await start(Number(process.env.QA_PORT || 4399));
await mkdir("qa/redesign", { recursive: true });
let failed = 0;
const jobs = [[320, "dark"], [390, "dark"], [390, "light"], [768, "dark"], [1024, "light"], [1440, "dark"], [1440, "light"], [1920, "dark"]].flatMap(([w, theme]) => PAGES.map((p) => ({ w, theme, p })));
const total = jobs.length;
await Promise.all([1, 2, 3].map(async () => {
  for (let j; (j = jobs.shift());) {
    const ctx = await browser.newContext({ viewport: { width: j.w, height: j.w < 768 ? 844 : 900 }, reducedMotion: "reduce" });
    await forcePrefs(ctx, { theme: j.theme });
    const page = await ctx.newPage(), errors = watch(page, base);
    await page.goto(base + j.p.path, { waitUntil: "load" });
    const broken = await page.evaluate(async () => {
      document.querySelectorAll("img[loading]").forEach((i) => { i.loading = "eager"; });
      await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
      return [...document.images].filter((i) => i.getAttribute("src") && !i.naturalWidth).map((i) => i.src);
    });
    const o = await overflow(page);
    if (shots) await page.screenshot({ path: `qa/redesign/${j.p.name}-${j.w}-${j.theme}.jpg`, fullPage: true, type: "jpeg", quality: 60 });
    if (errors.length || broken.length || o.overflow) { failed++; console.log(`FAIL ${j.p.path} ${j.w} ${j.theme}: ${[...errors, ...broken, o.overflow ? `scrolls to ${o.sw}: ${o.culprits}` : ""].join(" | ")}`); }
    await ctx.close();
  }
}));
await stop();
console.log(failed ? `${failed} of ${total} fail` : `pages: ${total} page and width combinations pass`);
process.exit(failed ? 1 : 0);
