// axe (WCAG 2.2 A and AA, plus best practice) on every page in both themes, and on open states.
import AxeBuilder from "@axe-core/playwright";
import { PAGES, start, forcePrefs } from "./lib.mjs";
const { browser, base, stop } = await start(4390);
const click = (s) => (p) => p.locator(s).first().click();
const states = [...PAGES.map((p) => ({ path: p.path })),
  { path: "/", note: "services list", act: click("[data-fly]") }, { path: "/", note: "menu", w: 390, act: click("[data-menu-open]") },
  { path: "/work/?type=digital&sector=fitness", note: "filtered" }, { path: "/contact/", note: "form errors", act: click(".form [type=submit]") },
  { path: "/creators-rush/", note: "phone", w: 390, act: click("#join [type=submit]") }, { path: "/services/#websites", note: "open item" },
  { path: "/work/photography-film/", note: "photo viewer", act: click("[data-shot]") }, { path: "/work/melukote-cafe/", note: "reel", act: click("[data-reel]") }];
const jobs = ["light", "dark"].flatMap((theme) => states.map((s) => ({ ...s, theme }))), total = jobs.length;
let bad = 0;
await Promise.all([1, 2, 3].map(async () => {
  for (let s; (s = jobs.shift());) {
    const ctx = await browser.newContext({ viewport: { width: s.w || 1280, height: 900 }, reducedMotion: "reduce" });
    await forcePrefs(ctx, { theme: s.theme });
    const page = await ctx.newPage();
    await page.goto(base + s.path, { waitUntil: "load" });
    if (s.act) await s.act(page);
    await page.waitForTimeout(250);
    const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
    for (const v of violations) { bad++; console.log(`${s.path} ${s.note || ""} ${s.theme}: ${v.id} (${v.impact}) ${v.nodes.slice(0, 4).map((n) => n.target.join(" ")).join(" ; ")} ${v.nodes[0].any[0]?.message || ""}`); }
    await ctx.close();
  }
}));
await stop();
console.log(bad ? `${bad} violations` : `axe: ${total} states, no violations`);
process.exit(bad ? 1 : 0);
