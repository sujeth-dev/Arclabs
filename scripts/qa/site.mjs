// Behaviour: keyboard, theme, filters, viewers, films, old links and forms (never sent anywhere real).
import assert from "node:assert/strict";
import { start, watch } from "./lib.mjs";
const { browser, base, stop } = await start(4391);
let passed = 0, failed = 0;
async function test(name, fn, opt = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce", ...opt });
  const page = await ctx.newPage(), errors = watch(page, base);
  page.setDefaultTimeout(6000);
  try { await fn(page, ctx); assert.deepEqual(errors, []); passed++; console.log(`ok   ${name}`); } catch (e) { failed++; console.log(`FAIL ${name}: ${e.message.split("\n").slice(0, 4).join(" ")}`); }
  await ctx.close();
}
const at = (p) => p.url().replace(base, ""), go = (p, u) => p.goto(base + u, { waitUntil: "load" }), focused = (p) => p.evaluate(() => document.activeElement.textContent.trim());
const phone = { viewport: { width: 390, height: 844 }, hasTouch: true };

await test("first tab stop skips to the content", async (p) => { await go(p, "/"); await p.keyboard.press("Tab"); assert.equal(await focused(p), "Skip to content"); await p.keyboard.press("Enter"); assert.equal(new URL(p.url()).hash, "#main"); });
await test("services list opens, closes with Escape and returns focus", async (p) => {
  await go(p, "/"); const b = p.locator("[data-fly]"); await b.focus(); await p.keyboard.press("Enter");
  assert.equal(await b.getAttribute("aria-expanded"), "true"); assert.equal(await p.locator("#fly-services a").count(), 7);
  await p.keyboard.press("Tab"); await p.keyboard.press("Escape"); assert(await p.locator("#fly-services").isHidden()); assert(await b.evaluate((e) => e === document.activeElement));
  await b.click(); for (let i = 0; i < 9; i++) await p.keyboard.press("Tab"); assert(await p.locator("#fly-services").isHidden());
});
await test("mobile menu traps focus, closes with Escape and links work", async (p) => {
  await go(p, "/"); const b = p.locator("[data-menu-open]"); await b.click(); for (let i = 0; i < 14; i++) await p.keyboard.press("Tab");
  assert(await p.evaluate(() => document.activeElement === document.body || !!document.activeElement.closest("#menu"))); await p.keyboard.press("Escape");
  assert(await b.evaluate((e) => e === document.activeElement)); await b.click(); await p.locator("#menu nav a", { hasText: "Creators Rush" }).click(); await p.waitForURL("**/creators-rush/");
}, phone);
await test("theme starts as Ink, switches, and is remembered", async (p) => {
  await go(p, "/"); const t = () => p.evaluate(() => document.documentElement.dataset.theme); assert.equal(await t(), "dark"); await p.locator(".nav [data-theme-toggle]").click();
  assert.equal(await t(), "light"); await go(p, "/work/tesorio/"); assert.equal(await t(), "light"); assert.equal(await p.locator('meta[name="theme-color"]').getAttribute("content"), "#F1EEE5");
});
await test("motion switch turns motion off for the page", async (p) => { await go(p, "/"); const b = p.locator("[data-motion-toggle]"); assert.equal(await b.getAttribute("aria-pressed"), "false"); await b.click(); assert.equal(await p.evaluate(() => document.documentElement.classList.contains("motion")), false); }, { reducedMotion: "no-preference" });
await test("work filters combine, share by address and survive Back", async (p) => {
  await go(p, "/work/"); const n = () => p.locator("[data-tiles] .tile:visible").count(), all = await n();
  assert.equal(all, Number(await p.locator('[data-type=""] span').textContent()));
  for (const t of ["social", "photo", "digital", "brand"]) { const b = p.locator(`[data-type="${t}"]`); await b.click(); assert.equal(await n(), Number(await b.locator("span").textContent()), t); }
  await p.locator('[data-type="digital"]').focus(); await p.keyboard.press("Enter"); await p.selectOption("[data-sector-select]", "fitness"); assert.equal(await n(), 2); assert.equal(at(p), "/work/?type=digital&sector=fitness");
  await p.reload(); assert.equal(await n(), 2); await p.goBack(); assert.equal(at(p), "/work/?type=digital");
  await p.locator('[data-type="photo"]').click(); await p.selectOption("[data-sector-select]", "b2b"); assert(await p.locator("[data-empty]").isVisible()); assert(await p.locator("[data-empty]").evaluate((e) => e.getBoundingClientRect().top < innerHeight), "the message is on screen"); await p.locator("[data-clear]").click(); assert.equal(await n(), all);
});
await test("sector links on Home open filtered work", async (p) => { await go(p, "/"); await p.locator('.sectors a[href*="fitness"]').click(); await p.waitForURL("**/work/?sector=fitness"); assert.equal(await p.locator("[data-tiles] .tile:visible").count(), 2); });
await test("photo viewer: open, arrow keys, close, focus returns", async (p) => {
  await go(p, "/work/photography-film/"); await p.locator('[data-kind="interior"]').click(); const n = await p.locator("[data-shot]:visible").count(); await p.locator("[data-shot]:visible").first().click();
  assert.equal(await p.locator("[data-viewer-count]").textContent(), `1 of ${n}`); await p.keyboard.press("ArrowRight"); assert.equal(await p.locator("[data-viewer-count]").textContent(), `2 of ${n}`);
  await p.waitForFunction(() => document.querySelector("[data-viewer-img]").naturalWidth > 900); await p.keyboard.press("Escape"); assert(await p.evaluate(() => document.activeElement.matches("[data-shot]")));
});
await test("logo viewer shows ten marks", async (p) => { await go(p, "/work/brand-identity/"); assert.equal(await p.locator("[data-mark]").count(), 10); await p.locator("[data-mark]").first().click(); await p.keyboard.press("ArrowLeft"); assert.equal(await p.locator("[data-mark-count]").textContent(), "10 of 10"); });
await test("client logos loop without a seam, pause on hover and work by keyboard", async (p) => {
  await go(p, "/"); const x = () => p.evaluate(() => new DOMMatrix(getComputedStyle(document.querySelector(".clients__track")).transform).m41);
  await p.locator(".clients").scrollIntoViewIfNeeded();
  const r = await p.evaluate(() => { const [a, b] = [...document.querySelectorAll(".clients ul")].map((u) => u.getBoundingClientRect()); const t = document.querySelector(".clients__track"); return { same: Math.abs(a.width - b.width) < 1, joined: Math.abs(a.right - b.left) < 1, fills: a.width >= innerWidth, hidden: document.querySelectorAll(".clients ul")[1].inert, links: document.querySelectorAll(".clients ul:not([inert]) a").length, runs: getComputedStyle(t).animationIterationCount, page: document.documentElement.scrollWidth <= innerWidth }; });
  assert.deepEqual(r, { same: true, joined: true, fills: true, hidden: true, links: 12, runs: "infinite", page: true });
  const a = await x(); await p.waitForTimeout(400); assert(await x() < a, "moves");
  await p.locator(".clients__view").hover(); const b = await x(); await p.waitForTimeout(300); assert.equal(await x(), b);
  await p.mouse.move(5, 5); await p.locator(".clients a").first().focus(); for (let i = 0; i < 11; i++) await p.keyboard.press("Tab");
  assert(await p.evaluate(() => { const q = document.activeElement.getBoundingClientRect(); return document.activeElement.pathname === "/work/nuanse/" && q.left >= 0 && q.right <= innerWidth; }), "focused logo is on screen");
  await p.evaluate(() => document.querySelector("[data-motion-toggle]").click());
  assert.deepEqual(await p.evaluate(() => { const t = document.querySelector(".clients__track"); return [getComputedStyle(t).animationName, getComputedStyle(t.children[1]).display, [...t.children[0].children].every((l) => { const q = l.getBoundingClientRect(); return q.left >= 0 && q.right <= innerWidth; })]; }), ["none", "none", true]);
}, { reducedMotion: "no-preference" });
await test("Cub & Co colourways work by click and arrow key", async (p) => {
  await go(p, "/work/brand-identity/"); const s = p.locator(".bk-swatch"); assert.equal(await s.count(), 13); await s.nth(3).click(); assert.equal(await s.nth(3).getAttribute("aria-pressed"), "true");
  await p.keyboard.press("ArrowRight"); assert.equal(await s.nth(4).getAttribute("aria-pressed"), "true");
  // Both exhibits are complete, and artwork with unfinished template text stays off the page.
  assert.deepEqual(await p.evaluate(() => [".bk-cub", ".bk-sand"].map((c) => document.querySelectorAll(`${c} [data-bk-reveal]`).length)), [4, 6]);
  assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll(".bk-exhibition img")].map((i) => i.getAttribute("src")).filter((u) => /care-label|thank-you-card|business-card|story-9x16|post-square|carousel-cover|pack-label|pack-tag|social-avatar|social-campaign|store-[dm]/.test(u))), []);
  assert(!/\[ ?\w+ ?\]|placeholder/i.test(await p.locator(".bk-exhibition").innerText()));
});
await test("reels play on request with controls", async (p) => { await go(p, "/work/melukote-cafe/"); await p.locator("[data-reel]").first().click(); const v = p.locator(".reel video"); assert.equal(await v.count(), 1); assert(await v.evaluate((e) => e.controls && /dosa-reel\.mp4$/.test(e.src))); });
await test("the Reduce motion switch stills everything and hides nothing", async (p) => {
  await go(p, "/about/"); await p.evaluate(() => document.querySelector("[data-motion-toggle]").click());
  assert.equal(await p.locator(".markstory .cl").evaluate((e) => getComputedStyle(e).opacity), "1");
  const moving = await p.evaluate(async () => { const seen = []; for (let y = 0; y < document.documentElement.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); seen.push(...document.getAnimations().map((a) => a.animationName || a.transitionProperty || "script")); } return seen; });
  assert.deepEqual(moving, []);
}, { reducedMotion: "no-preference" });
await test("loops stay still with reduced motion and offer Play", async (p) => { await go(p, "/"); assert.equal(await p.locator("video[src]").count(), 0); assert.equal((await p.locator(".reelwide [data-loop-toggle]").textContent()).trim(), "Play film"); });
await test("phones get the tall showreel", async (p) => { await p.setViewportSize({ width: 390, height: 844 }); await go(p, "/"); await p.locator(".reelwide").scrollIntoViewIfNeeded(); await p.waitForFunction(() => document.querySelector(".reelwide video").src.endsWith("arc-film-tall.mp4")); const b = await p.locator(".reelwide .loop").boundingBox(); assert.ok(b.height > b.width); }, { reducedMotion: "no-preference" });
await test("the showreel loads only when it is near the screen", async (p) => { await go(p, "/"); await p.waitForTimeout(400); assert.equal(await p.locator("video[src]").count(), 0); await p.locator(".reelwide").scrollIntoViewIfNeeded(); await p.waitForFunction(() => document.querySelector(".reelwide video").src); }, { reducedMotion: "no-preference" });
for (const [from, to] of Object.entries({
  "/lab/": "/work/", "/lab/#web-projects": "/work/digital-experiences/", "/lab/#file-velmont": "/work/#file-velmont", "/lab/websites/": "/work/digital-experiences/", "/lab/logos/#mark-rose": "/work/brand-identity/#mark-rose",
  "/lab/#mark-rose": "/work/brand-identity/#mark-rose", "/lab/brand-kits/#sandune": "/work/brand-identity/#sandune", "/lab/digital-growth/#svojas": "/work/social-campaigns/#svojas", "/elements/#seo": "/services/#seo",
  "/?need=seo,crm#contact": "/contact/?need=seo,crm", "/?element=get-found#contact": "/contact/?element=get-found", "/#file-zingara": "/work/zingara/",
})) await test(`old link ${from}`, async (p) => { await go(p, from); await p.waitForFunction((t) => (location.pathname + location.search + location.hash).startsWith(t), to); });
await test("the home dome never touches the text or buttons", async (p) => {
  for (const width of [768, 1024, 1280, 1366, 1536, 1920, 2560]) {
    await p.setViewportSize({ width, height: 800 }); await go(p, "/");
    const gap = await p.evaluate(() => { const d = document.querySelector(".hero__disc").getBoundingClientRect(), r = d.width / 2; let g = 1e9; for (const e of document.querySelectorAll(".hero__lead, .hero__act p, .hero__act a")) { const q = e.getBoundingClientRect(); for (const x of [q.left, q.right]) g = Math.min(g, Math.hypot(x - d.x - r, q.bottom - d.y - r) - r); } return Math.round(g); });
    assert(gap >= 16, `${gap}px at ${width}`);
  }
});
await test("client photos stay in the work pages", async (p) => {
  for (const u of ["/", "/services/", "/creators-rush/", "/about/", "/contact/", "/services/social-media-marketing/", "/services/performance-marketing/", "/services/branding-creative-design/", "/services/google-setup-seo/"]) {
    await go(p, u); const stray = await p.locator('main img[src*="/media/work/"]').evaluateAll((l) => l.map((i) => i.getAttribute("src")).filter((s) => !/\/(crest|desktop(-2)?|home|board)-|\/reel\//.test(s))); assert.deepEqual(stray, [], u);
  }
});
await test("every old anchor still exists", async (p) => {
  for (const [u, list] of Object.entries({ "/": "approach process contact lab elements work", "/services/": "elements capabilities going-online establish-your-presence get-found reach-the-right-people convert-and-grow branding-design websites e-commerce redesigns seo google-maps-local ai-search content digital-presence social-media paid-ads lead-generation art-film conversion crm loyalty-retention analytics lead-booking custom-systems", "/work/": "file-velmont file-the-possah file-zingara file-assetly file-fitness-garage file-aivora-india file-nuanse web-projects logos", "/work/social-campaigns/": "brands campaigns seo going-online svojas iconic-bengaluru the-shallot-kitchen", "/work/brand-identity/": "logos cub-and-co sandune mark-carlos" })) {
    await go(p, u); const lost = await p.evaluate((l) => l.filter((i) => !document.getElementById(i)), list.split(" ")); assert.deepEqual(lost, [], u);
  }
});
await test("a capability link opens that item", async (p) => { await go(p, "/services/#seo"); assert(await p.locator("#seo").evaluate((e) => e.open)); });
await test("services in the address are ticked in the form", async (p) => {
  await go(p, "/contact/?service=web-technology&need=seo&element=get-found"); assert.deepEqual(await p.locator('[name="service"]:checked').evaluateAll((l) => l.map((i) => i.value)), ["google-setup-seo", "web-technology"]); assert(/Get found/i.test(await p.locator("[data-form-about]").textContent()));
});
await test("form asks for what is missing, one contact detail is enough", async (p) => {
  await go(p, "/contact/"); await p.locator(".form [type=submit]").click(); assert.equal(await p.evaluate(() => document.activeElement.id), "p-name"); assert(await p.locator("#p-email-err").isVisible());
  await p.fill("#p-name", "Test"); assert(await p.locator("#p-name-err").isHidden()); await p.fill("#p-phone", "8618836562"); assert(await p.locator("#p-email-err").isHidden());
  await p.fill("#p-email", "nope"); await p.locator(".form [type=submit]").click(); assert(/incomplete/.test(await p.locator("#p-email-err").textContent()));
});
const mock = async (p, status) => {
  const sent = []; await p.addInitScript(() => { window.ev = []; document.addEventListener("arc:track", (e) => window.ev.push(e.detail.name)); });
  await p.route("**/js/config.js", async (r) => { const s = await r.fetch(); await r.fulfill({ response: s, body: (await s.text()).replace('formspreeId: ""', 'formspreeId: "test"') }); });
  await p.route("https://formspree.io/**", (r) => { sent.push(r.request().postData()); return r.fulfill({ status, headers: { "access-control-allow-origin": "*" }, body: "{}" }); }); return sent;
};
const fill = async (p) => { await p.fill("#p-name", "Test Person"); await p.fill("#p-email", "test@example.com"); await p.fill("#p-message", "A test"); await p.locator('.picks input[value="creators-rush"]').check(); await p.locator(".form [type=submit]").click(); };
await test("the creator map lights only the chosen goal", async (p) => {
  await go(p, "/creators-rush/");
  const lit = () => p.locator(".net__svg--wide .n").evaluateAll((l) => l.filter((n) => getComputedStyle(n).getPropertyValue("--line").trim() === "1").map((n) => n.textContent).sort().join());
  assert.equal(await lit(), "City life,Families,Food");
  await p.locator("#goal-1").focus(); await p.keyboard.press("ArrowDown"); await p.keyboard.press("ArrowDown"); await p.keyboard.press("ArrowDown");
  assert.equal(await lit(), "Fitness,Music,Students"); assert(await p.locator("#goal-4-text").isVisible()); assert(!(await p.locator("#goal-1-text").isVisible()));
});
await test("every number shown is the one it dials", async (p) => {
  for (const u of ["/", "/contact/", "/privacy/"]) {
    await go(p, u); const digits = (t) => t.replace(/\D/g, "");
    for (const [href, text] of await p.locator('a[href^="tel:"], a[data-contact="whatsapp"], .contact a[href*="wa.me"]').evaluateAll((l) => l.map((a) => [a.href, a.textContent]))) if (/\d{5}/.test(text)) assert.equal(digits(text), digits(href), `${u} shows ${text}`);
    assert(!/80885/.test(await p.content()), u);
  }
});
await test("clients on Home follow the agreed order", async (p) => {
  await go(p, "/"); const names = await p.locator("#work .tiles").first().locator("h3 a").allTextContents();
  assert.deepEqual(names, ["Tesorio", "Nook 43", "Melukote Cafe", "Quarter Stories"]);
});
await test("a sent form shows thanks and counts once (mocked)", async (p) => { const sent = await mock(p, 200); await go(p, "/contact/"); await fill(p); await p.locator("[data-form-done]").waitFor({ state: "visible" }); assert.equal(sent.length, 1); assert(/creators-rush/.test(sent[0]) && /test@example\.com/.test(sent[0])); assert.deepEqual(await p.evaluate(() => window.ev), ["enquiry_sent"]); });
await test("a failed send keeps the text and says so (mocked)", async (p) => { const sent = await mock(p, 500); await go(p, "/contact/"); await fill(p); await p.waitForFunction(() => /didn’t send/.test(document.querySelector("[data-form-status]").textContent)); assert.equal(sent.length, 1); assert.equal(await p.inputValue("#p-message"), "A test"); assert(await p.locator(".form [type=submit]").isEnabled()); assert.deepEqual(await p.evaluate(() => window.ev), []); });
await test("a bot that fills the hidden field sends nothing (mocked)", async (p) => { const sent = await mock(p, 200); await go(p, "/contact/"); await p.evaluate(() => { document.querySelector("#p-gotcha").value = "x"; }); await fill(p); await p.locator("[data-form-done]").waitFor({ state: "visible" }); assert.equal(sent.length, 0); });
await test("analytics waits for consent, and No thanks later stops it and clears its cookies (mocked)", async (p) => {
  let loads = 0; await p.route("**/js/config.js", async (r) => { const s = await r.fetch(); await r.fulfill({ response: s, body: (await s.text()).replace('ga4Id: ""', 'ga4Id: "G-TEST"') }); });
  await p.route("https://www.googletagmanager.com/**", (r) => { loads++; return r.fulfill({ status: 200, contentType: "text/javascript", body: "document.cookie='_ga=1;path=/';document.cookie='_ga_TEST=1;path=/'" }); });
  const cookies = () => p.evaluate(() => document.cookie); await go(p, "/"); assert.equal(loads, 0); await p.click('[data-consent="granted"]'); await p.waitForFunction(() => /_ga=/.test(document.cookie)); assert.equal(loads, 1);
  await p.click("[data-consent-open]"); await p.click('[data-consent="denied"]'); assert.equal(await cookies(), ""); assert.equal(await p.evaluate(() => window["ga-disable-G-TEST"]), true); await go(p, "/about/"); assert.equal(loads, 1); assert.equal(await p.locator(".consent").count(), 0);
});
await test("brand and creator forms send separately (mocked)", async (p) => {
  const sent = await mock(p, 200); await go(p, "/creators-rush/"); await p.fill("#c-name", "Maker"); await p.fill("#c-phone", "9999999999"); await p.fill("#c-platform", "Instagram"); await p.fill("#c-profile", "instagram"); await p.click("#join [type=submit]"); assert(await p.locator("#c-profile-err").isVisible());
  await p.fill("#c-profile", "instagram.com/x"); await p.click("#join [type=submit]"); await p.locator("#join [data-form-done]").waitFor({ state: "visible" }); assert(/Creators Rush creator/.test(sent[0]) && /https:\/\/instagram\.com\/x/.test(sent[0])); assert(await p.locator("#launch form").isVisible());
});
await test("without JavaScript the pages read, link and show pictures", async (p) => { for (const u of ["/", "/work/", "/contact/", "/work/photography-film/"]) { await go(p, u); assert(await p.locator("h1").isVisible()); assert(await p.locator("#menu").isHidden()); } assert(await p.locator("[data-shot]").first().isVisible()); assert(await p.locator("[data-gallery-filters]").isHidden()); }, { javaScriptEnabled: false });
await test("an unknown address gets the 404 page", async (p) => { const r = await go(p, "/nothing-here/"); assert.equal(r.status(), 404); assert(await p.locator("h1", { hasText: "didn’t land" }).isVisible()); });
await stop();
console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
