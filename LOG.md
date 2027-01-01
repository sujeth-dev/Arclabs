# Build log

Dated entries: what was done, what was tested, what failed, the fix.

## 2027-01-01 - New Home film

**Requested by the owner:** replace the weak clips in the Home film and give it one colour look. After review: replace the pouring shot in the kitchen, steady the overhead dosa shot, and publish.

**Done:** a new film of eight scenes, from the first dosa to the last pour, cut from the December shoots for Melukote Cafe and Quarter Stories with one oven shot from Tesorio. Phones now get their own tall cut. The two overhead shots are stabilised. The caption names the three clients shown; Nook 43 is not in this film. The files have new names, because browsers keep media for a week.

**Validation:** viewed playing at 1440, 768 and 390 pixels in both themes. `npm run check` and the search audit pass. Behaviour 44/44, with a new test for the phone cut. Page, width and theme combinations 240/240. Axe: 76 states, no violations. Lighthouse mobile performance on Home: 99, layout shift 0.

**Open:** the oven shot comes from a finished reel and is softer than the rest. Replace it when the original is available.

## 2026-12-31 - Quarter Stories pictures and film

**Requested by the owner:** change the Christmas poster to the one with the tree in an ice glass, and use the supplied photograph and film in place of the food table and the plain pattern.

**Done:** the tree poster replaces the ribbon poster. The three drinks photograph replaces the food table. The welcome film fills the pattern tile, with a cover of the host greeting guests at the door. The film has no sound, like the others on the site. The media list is refreshed from the built pages.

**Validation:** viewed at 1440, 768 and 390 pixels in both themes, and the film plays. `npm run check` and the search audit pass. Behaviour 43/43. Page, width and theme combinations 240/240. Axe: 76 states, no violations. Lighthouse mobile performance: 98.

## 2026-12-31 - About drawing

**Requested by the owner:** replace the About drawing. The owner chose "One table" from four options.

**Done:** the row of joined arcs is now a team around one table, seen from above, with a laptop, colour cards, camera and phone. The About share image is redrawn.

**Validation:** viewed at 1440, 768 and 390 pixels in both themes. `npm run check` and the search audit pass. Behaviour 43/43. Page, width and theme combinations 240/240. Axe: 76 states, no violations.

## 2026-12-31 - Creators Rush map and two service patterns

**Requested by the owner:** the connected map looked like a virus; bring back the earlier look of rings with dots. Change the Social Media Marketing, Performance Marketing and Branding & Creative Design patterns: an Instagram-style profile for social and a brand kit for branding.

**Done:** the map is now rings with points in orbit and named creators on them. The four goals work as before and fill in their creators. The Creators Rush card uses the same drawing. Social Media Marketing is a drawn profile named "Your brand", with no follower counts because it is not a real account. Branding & Creative Design is a brand kit: logo, type, colour, pattern, card and app icon. Performance Marketing is a row of columns, each higher than the last. Share images are redrawn to match.

**Validation:** viewed at 1440, 768 and 390 pixels. `npm run check` and the search audit pass. Behaviour 43/43. Page, width and theme combinations 240/240. Axe: 76 states, no violations. Lighthouse mobile performance: Creators Rush 100, Social Media Marketing 100, layout shift 0.

## 2026-12-31 - New phone number and release

**Requested by the owner:** change the website number to +91 86188 36562, the one in the brochure, and merge to `main`.

**Done:** the number is updated for calls, WhatsApp, search descriptions and structured data. The Contact description now reads it from `js/config.js`. `main` is merged into this branch first. Its only extra commit repeats a search update already here, so this branch's pages are kept. `main` publishes to the live site, so this merge is the release.

**Fixed after release:** the live check found the old number still shown as text, because it was written with fixed spaces and missed by the first search. All visible numbers now come from `js/config.js`, and a new test compares each number shown with the number it dials.

**Validation:** the live metadata, redirect and crawler audit passes for 29 pages. Home, Creators Rush and Contact load without errors.

**Rollback:** promote the previous production deployment in Vercel (commit `b6b4cc2`), or revert the merge.

**Still open:** the templates in `brand-assets/` (business card, closing slide, brochure) show the old number. Forms open the visitor's email app until a form ID is added.

## 2026-12-31 - Owner review changes

**Requested by the owner:** client order, an opening pattern that never stops, fewer repeated Christmas posters, a logo for The Possah, a new Creators Rush, a better branding pattern, a sharper Nook 43 background, a better lead photograph for photography, and Instagram links.

**Done:**

- Clients now run Tesorio, Nook 43, Melukote Cafe, Quarter Stories on Home, Work, Social & Campaigns and the logo row.
- The points on the Home rings keep moving. They rest when off screen and stand still when motion is reduced.
- Quarter Stories shows one Christmas poster instead of three. Its lattice pattern and a drink photograph take the other places.
- The Possah shows its logo in every grid. Its page keeps the green opening screen and drops the product screens.
- Creators Rush is new: a map of creators and their followers, four goals that light up a route, and the campaign steps on one line. The three older format cards are gone. Both forms are unchanged.
- The branding pattern is redrawn from the ARC mark at several sizes.
- The Nook 43 check is a vector file, sharp at any size. The page opens on a photograph of the room.
- Photography & Film leads with the Tesorio sharing board, and Social & Campaigns shows the Nook 43 table film. The brownie pictures are off the site.
- Nook 43 and Quarter Stories link to the Instagram pages the owner supplied.

**Check changed:** the page validator allows radio buttons in one group to share a name, which HTML requires. The site had none before.

**Validation:** viewed at 1440, 768 and 390 pixels across both themes. `npm run check` passes (619 internal references). Behaviour 42/42 with new tests for the map and the client order. Page, width and theme combinations 240/240. Axe: 76 states, no violations. Search audit and script size pass. Lighthouse mobile performance: Home 100, Creators Rush 100, Nook 43 98, layout shift 0.

**Limits:** Instagram asks for a login, so the links need opening by hand and no pictures were taken from it. No file was deleted.

## 2026-12-31 - Moving client logos

**Requested by the owner:** all client logos on Home in a continuous, endless loop.

**Done:** the four still logos are now all twelve clients in one tone, moving slowly without a seam. Each logo opens that client's page. The row pauses while the pointer is on it, returns to its start for keyboard users, and stands still in rows when motion is reduced. The first paint now respects the system motion setting, so the row does not change shape while loading. The one-tone files come from `scripts/media/client-logos.mjs`.

**Validation:** viewed at 1440, 768 and 390 pixels in both themes, and with motion reduced. `npm run check` passes (639 internal references). Behaviour 40/40 with a new test for the loop; its first run failed because the test had reduced motion on, and the test was corrected. Page, width and theme combinations 240/240. Axe: 76 states, no violations. Search audit and script size pass. Lighthouse mobile: Home 99, About 100, Tesorio 99, layout shift 0.

## 2026-12-31 - Final checks and documents

**Reviewed:** every check in `README.md`, run on the finished branch, and the project documents.

**Updated:** `README.md` had most of its sections twice and now has one copy. `HANDOFF.md`, `TODO.md`, `REDESIGN-PLAN.md` and `DECISIONS.md` (D44) match the current state. `MEDIA-MANIFEST.md` now lists where each picture is really used.

**Validation:** `npm run check` passes (629 internal references). Behaviour 39/39. Page, width and theme combinations 240/240. Axe: 76 states, no violations. Search audit passes locally. IndexNow tests pass. Script size is within budget on every page. Lighthouse mobile performance: Home 100, Services 100, Creators Rush 100, Work 99, Tesorio 99, Contact 99, with layout shift 0 on each. All seven client websites and the WhatsApp link answer.

**Limits:** five Instagram links and the Svojas shop refuse automatic requests (429 and 403), so they need opening by hand. The preview needs a Vercel login, so checks ran on a local copy. Live checks wait for release. `npm audit` last reported six issues in development tools, none of which reach the site.

## 2026-12-31 - Image and media audit

**Reviewed:** every picture, poster, film and logo shown on the 29 indexed pages, with its file size and the largest size it is drawn at. The full result, with the image sets needed, is in `MEDIA-AUDIT.md`.

**Found and fixed:** Brand Identity showed unfinished template pieces ("Photo placeholder", "handle to confirm", empty brackets). It now keeps the strongest finished pieces and is 3,900 pixels shorter on desktop. Working notes are cropped off the SanDune and Nook 43 artwork. Social & Campaigns swaps a Tesorio poster whose offer ends today, and two sets of small Instagram screenshots give way to ARC patterns. The Nook 43 table film has a better cover. No file was deleted.

**Check changed:** the Brand Identity test expected more than ten sections. Five were removed on purpose, so it now expects the exact sections of each exhibit and fails if unfinished artwork or placeholder text returns.

**Validation:** changed pages viewed at 1440, 768 and 390 pixels, with both themes covered across those widths. `npm run check` passes (629 internal references). Behaviour 39/39. Page, width and theme combinations 240/240. Axe: 76 states, no violations. Search audit passes. Lighthouse mobile: Brand Identity, Social, Photography and Work all 99, layout shift 0.

## 2026-12-31 - Speed review

**Reviewed:** loading speed, page weight and layout shift on all 29 indexed pages with mobile throttling, run locally.

**Found:** no page below the target, so no page was changed. The heaviest download is the Home showreel (2.7 MB); it loads only as it comes into view and stays off when the visitor has data saving on.

**Validation:** Lighthouse mobile performance is 98 to 100 on every page: Home 100, Services 100, Creators Rush 100, Work 99, About 100, Contact 99. Largest paint 1.5 to 2.3 seconds, blocking time 0, layout shift 0. A separate phone-sized check of 15 pages, scrolled to the end, also measured layout shift 0. First view is 87 to 312 KB on those pages. JavaScript is 5.9 to 11.5 KB compressed per page. `npm run check` passes and behaviour is 39/39. These are local results; the live site should be measured again after release.

## 2026-12-31 - Search and share images

**Reviewed:** titles, descriptions, heading order, links between pages, structured data and share images on all 30 pages. Every page has one main heading, no skipped heading levels and its own title; structured data types suit each page.

**Found and fixed:** the twelve client share images showed photographs or screenshots, several cut mid-word, and now show the client's logo, colours and pattern over an ARC Labs strip; the six service descriptions all ended with the same sentence and now say what each service covers; no page content linked to About, and Home now does; the Home description is shorter (it was 175 characters).

**Validation:** all share images viewed; the changed Home section viewed at 1440, 768 and 390 pixels. `npm run check` passes (688 internal references). Behaviour 39/39. Page, width and theme combinations 240/240. Axe: 76 states, no violations. Search audit passes locally on 29 pages. Search results themselves cannot be judged before release.

## 2026-12-31 - Motion

**Reviewed:** every animation, transition and film on nine page types while scrolling, in three modes: normal, system reduced motion, and the footer switch. Nothing loops except the showreel, and layout shift was 0 in all of them.

**Found and fixed:** the mark on About drew itself on page load, below the screen, and now draws when it is reached; the "Reduce motion" switch made that mark disappear, and it now stays visible; the switch missed small details such as the header shadow; for a visitor whose system asks for less motion, turning motion back on now restores the page's transitions as well as the films. The choice still applies to one page only, as decided in D30.

**Check added:** with the switch on, a full scroll of About must run no animation and the mark must be visible.

**Validation:** About reviewed at 1440 and 390 pixels during and after the drawing. `npm run check` passes (688 internal references). Behaviour 39/39. Page, width and theme combinations 240/240. Axe: 76 states, no violations. Search audit passes locally on 29 pages. Mobile Lighthouse performance: Home 99, About 100, Brand Identity 99.

## 2026-12-31 - Copy on every page

**Reviewed:** all visible text on the 30 pages, including repeated phrases, numbers and claims. The counts on Brand Identity (thirteen colour pairs, ten marks, two systems) match what the page shows. Client taglines and main headings were left alone.

**Changed:** the nineteen specific services on the Services page, which leaned on repeated phrases such as "next step" and "interest to action", now say what the work is; three outcome lines and one question are plainer; "three months of posts" is gone because it cannot be proved; "Most businesses" on About is now "Many businesses"; links to website projects say "See", since those pages now show the work rather than describe it; apostrophes are consistent.

**Validation:** Services reviewed at 1440, 768 and 390 pixels, with every item open. `npm run check` passes (688 internal references). Behaviour 38/38. Page, width and theme combinations 240/240. Axe: 76 states, no violations, run before the last four wording edits. Search audit passes locally on 29 pages.

## 2026-12-31 - About, Contact, Privacy and 404

**Found and fixed:** the About heading split "growth-minded" across two lines on phones; on Contact the business box was not marked optional, the button only said "Send", one divider was short and the service choices took seven rows on phones, now five; Privacy did not mention the cookies Google Analytics sets when allowed; choosing "No thanks" after allowing analytics did not stop it on that page or clear its cookies, and now does; the 404 page has its own ARC drawing. Analytics is still off, because no ID is set.

**Checks added:** a mocked test covers the analytics choice: nothing loads before consent, and a later refusal stops it and clears its cookies.

**Validation:** reviewed at 1440, 768 and 390 pixels in both themes, and About at 320. `npm run check` passes (688 internal references). Behaviour 38/38. Page, width and theme combinations 240/240, after the first run caught the new heading overflowing at 320. Axe: 76 states, no violations. Search audit passes locally on 29 pages. Mobile Lighthouse performance: Home 99, About 100, Contact 99, Privacy 100.

## 2026-12-31 - Work page, filters and collections

**Found and fixed:** Digital Experiences printed the word "undefined" under all eight projects, left by the earlier website-page rebuild, and now shows each project's line; its faulty Aivora India and NUANSE phone screenshots are gone; when no project matched both filters on Work, the message sat below the screen and the page looked blank; the photography gallery went from 27 photographs to 13 and always ends on a full row, with two filters instead of three; reels no longer leave one alone on tablets; Svojas lists two links instead of five. Brand Identity had no faults and is unchanged.

**Checks added:** `npm run check` now fails if a page prints a missing value, and the filter test makes sure the empty message is on screen. Both were seen to fail on the faulty versions first.

**Validation:** reviewed at 1440, 768 and 390 pixels in both themes, plus filtered and empty views. `npm run check` passes (688 internal references). Behaviour 37/37. Page, width and theme combinations 240/240. Axe: 76 states, no violations. Search audit passes locally on 29 pages. Mobile Lighthouse performance, before the final empty-message fix: Work 99, Social 98, Photography 100, Digital 100, Brand 99.

## 2026-12-31 - Creators Rush and its forms

**Found and fixed:** four boxes that may be left empty were not marked optional; a profile typed as `instagram.com/name` was refused, and `https://` is now added for the visitor; the steps put posting before approval; two brand form labels were unclear and now read "Who do you want to reach?" and "What are you promoting?"; the contact row sat slightly out of line; the three picture cards were taller than needed on phones. On wide screens the form heading now stays in view beside its form.

**Validation:** reviewed at 1440, 768 and 390 pixels in both themes, with empty, error and completed forms. The creator form test now also covers a link typed without `https://`. No real enquiry was sent. `npm run check` passes (768 internal references). Behaviour 37/37. Page, width and theme combinations 240/240. Axe: 76 states, no violations. Search audit passes locally on 29 pages. Mobile Lighthouse: all six pages pass; Creators Rush performance 100. After the last change, card shape on phones, the site check, behaviour and page suites were run again.

## 2026-12-31 - Website project pages in each client's brand

**Changed at the owner's request:** LMF, The Possah, Velmont Design, Zingara, Assetly, Fitness Garage, Aivora India and NUANSE Studio now follow the client pages: logo and pattern, name, one line, a link to the live site and up to three screens. The brief, approach, facts and deliverables text is gone. The patterns are drawn from each brand's own shapes; LMF uses its own. Headings use the closest open-licence typeface; LMF uses Unbounded, named on its brand board.

**Found and fixed:** two phone screenshots, Aivora India and NUANSE Studio, were caught during an animation and are no longer shown, nor is a half-faded NUANSE desktop screenshot; the LMF page took 3.2 seconds to show its largest element on mobile, now 2.3 seconds.

**Validation:** reviewed at 1440, 768 and 390 pixels in both themes. `npm run check` passes (763 internal references). Behaviour 37/37. Page, width and theme combinations 240/240. Axe: 76 states, no violations. Search audit passes locally on 29 pages. Mobile Lighthouse performance: 98 or 99 on all eight pages.

## 2026-12-31 - Client pages in each client's brand

**Changed at the owner's request:** Tesorio, Nook 43, Quarter Stories and Melukote Cafe each have a page in their own brand: logo and pattern first, then name, one line, the Instagram name where confirmed, and six pictures or reels. The brief, approach and deliverables text is gone. Cream shows the brand by day and Ink by evening. Headings use Playfair Display for Tesorio and Fraunces for Nook 43, both under the SIL Open Font License.

**Found and fixed:** the Quarter Stories crest sat under the header on small screens; the Tesorio page took 2.8 seconds to show its largest element on mobile because of a heavy logo file, now 2.0 seconds.

**Validation:** reviewed at 1440, 768 and 390 pixels in both themes; a reel plays inside the grid. `npm run check` passes (765 internal references). Behaviour 37/37. Page, width and theme combinations 240/240. Axe: 76 states, no violations. Search audit passes locally on 29 pages. Mobile Lighthouse performance: Tesorio 99, Nook 43 98, Quarter Stories 98, Melukote Cafe 100.

**Not done yet:** the eight website project pages get the same treatment next. Files needed for later are listed in `LOOP.md`.

## 2026-12-31 - Services refinements

**Found and fixed:** the photography hero left empty space under its picture; the branding pattern showed hairline seams; example tiles in one row had different heights on tablets; the single example on Performance Marketing filled more than a screen on desktop; intro lines left one or two words alone; the engagement line needed a comma and its note needed space; the Services closing said "Tell us" twice. The example headings on Performance Marketing and Google Setup & SEO now say what the work is, because those projects are not recorded as ad or search work.

**Validation:** reviewed all seven pages at 1440, 768 and 390 pixels in both themes. `npm run check` passes (36 HTML files, 885 internal references). Behaviour 37/37. Page, width and theme combinations 240/240. Axe: 76 states, no violations. Search audit passes locally on 29 pages.

## 2026-12-31 - Header and footer

**Changed at the owner's request:** the header is now a floating glass bar, and the point from the ARC mark hops along an arc to the link in use. The services panel and the phone menu use the same glass. The footer puts large page links on one side, a glass panel over the ARC rings on the other, and the full-width mark below, with the local time in Bengaluru. The glass turns solid when a visitor asks for less transparency, and the point and rings stay still with reduced motion.

**Validation:** reviewed at 1440, 768 and 390 pixels in both themes. `npm run check` passes (36 HTML files, 885 internal references). Behaviour 37/37. Page, width and theme combinations 240/240. Axe: 76 states, no violations. Search audit and script budget pass. Mobile Lighthouse on six pages: performance 97 to 100, all other scores 100, no layout shift.

## 2026-12-31 - Home refinements

**Found and fixed:** on phones the "g" in "Design." ran into "Build."; the work heading left one word on its own line and claimed a result, so it now reads "Work you can walk into."; the "Ready for launch" label wrapped with a stray indent on tablets; the Creators Rush card left half the tablet width empty; the Tesorio logo touched the arch behind it; the closing pattern ran through the text and buttons on phones and tablets. The closing section, Tesorio tile and label fixes apply on every page that uses them.

**Validation:** reviewed Home at 1440, 768 and 390 pixels in both themes. `npm run check` passes (36 HTML files, 885 internal references). Behaviour 37/37. Page, width and theme combinations 240/240. Axe: 76 states, no violations. Search audit passes locally on 29 pages.

## 2026-12-31 - ARC in Motion redesign

**Built:** new Home, Work with four collections and twelve project pages, Services with six service pages, Creators Rush, About, Contact, Privacy and 404. Pages are generated from `data/` by `npm run build` and committed. Dark (Ink) and light (Cream) themes, silent films, filters, photo and logo viewers, project and creator forms.

**Pictures:** client media now appears only on work pages, the photography service page and one showreel on Home. Service lists and heroes, Creators Rush and About use artwork drawn from the ARC mark. Client tiles use each client's logo and colours. All 27 share images were regenerated.

**Removed:** `js/{growth,lab,lab-routing,services,elements}.js`, `data/content.js`, `scripts/media/{process,capture}.mjs` and the test suites `shell, content, growth, services, brand-kits, theme-seo, look, keyboard`. The new pages and checks replace them. Older images were left in place.

**Fixed during review:** the home dome touched the buttons on small laptops and wide screens (now measured at seven widths); two Nook 43 pattern files were missing; brand pages showed another client's photo in the next-project band.

**Validation:** `npm run check` passes (36 HTML files, 885 internal references). Behaviour 37/37. Page, width and theme combinations 240/240. Axe: 76 states, no violations. Search audit passes locally on 29 pages. JavaScript is within budget on all pages. IndexNow safeguards 3/3. Mobile Lighthouse on six pages: performance 98 to 100; accessibility, best practices and SEO 100.

**Limits:** not released. Live checks have not been run. Forms open the visitor's email app until an ID is set; sending was tested with a mock only. The Svojas store still answers 403 to the link checker.

## 2026-10-29 ? Search targeting and production discovery

- Added maintained, page-specific titles and descriptions for brand, Bengaluru/Bangalore websites, branding and marketing searches. Kept the Growth project description branch-specific. Regenerated Open Graph, Twitter and JSON-LD together; page bodies, assets, CSS, navigation and runtime JavaScript are unchanged.
- Added a public IndexNow verification key, dependency-free dry-run/submission script, production matching safeguards and three passing tests. Main pushes notify only after changed pages match production; weekly/manual audits check live search configuration. Added workflow receipts and documented account-dependent indexing, analytics, profile and Brave Search follow-ups in SEARCH-STRATEGY.md.
- Verified the updated www redirect returns 308, including inner pages and favicon. Existing favicon files remain valid; no artwork replacement or unstable cache-busting URL was added. The sitemap already contains the eight canonical URLs with accurate release dates and remains unchanged.
- Validation: static/shared-shell/content checks pass; the metadata/schema/crawler audit and all 32 deterministic screenshot comparisons pass with no pixel differences. Keyboard: 95 passed. Axe: zero violations. Internal links: 275 checked, none broken. Runtime JavaScript remains within budget. Mobile Lighthouse: Home, Services and Growth each score 99 performance and 100 accessibility, best practices and SEO; CLS/TBT remain zero. IndexNow acceptance and live deployment are checked after pushing; Search Console/Bing account submissions and real crawler-log verification require access.


## 2026-10-29 ? Collaborative pages portfolio grouping

- Moved Iconic Bengaluru and The Shallot Kitchen after Svojas and its social posts under Collaborative pages. Revised their copy and labels to describe content collaborations only; retained existing media, external links and project anchors.
- Removed both preview tiles from the Lab overview; Svojas remains. Home had no direct listing for either project. Updated Growth social descriptions and generated schema to match the collaboration relationship.
- Updated direction notes. Delivered on update/collaborative-pages separately from main; local Brand Kits plan files remain untouched.
- Validation: static/content/shared-shell checks and search audit pass; 273 internal references resolve. Growth checks pass at 390, 768, 1024 and 1440px in Ink and Cream, with zero axe violations, working controls, blocked embeds and no-JavaScript reading. Focused Lab/Growth checks confirm ordering, removed tiles and no overflow at all eight width/theme combinations; reviewed desktop and phone captures.

## 2026-10-29 — Internal technical SEO and AI search audit

- Audited official OpenAI, Anthropic, Perplexity, Google and Microsoft search/crawler guidance. Kept all changes internal: page bodies, rendering head code, CSS, runtime JavaScript, media and navigation are unchanged.
- Made search/retrieval crawler access explicit without changing training access. Added permanent index.html normalization, including the old Elements HTML endpoint, with equivalent local preview handling and preserved enquiry queries.
- Connected Organization, WebSite, pages, breadcrumbs, service catalogs and all nineteen Capabilities with stable entity IDs. Matched service descriptions to existing source data; removed unsupported legal/language claims and speculative entity aliases. Kept existing accurate page titles/descriptions and the eight-page sitemap; added social image MIME and alternative metadata.
- Added an idempotent development-only schema generator and repeatable search audit. Recorded platform decisions, absence of a clear llms.txt benefit, and external account/log-verification follow-ups in SEARCH-AUDIT.md. No new dependencies, hidden text, AI-only pages or runtime work.
- Validation: npm check passes; 95 keyboard checks pass; axe reports zero violations in both themes and interactive states; 275 internal references resolve; JS remains below budget. The existing Svojas external store still returns 403 to the link checker's request; no internal link fails.
- Search audit passes on all eight canonical pages, including eight simulated crawler identities, static text, metadata agreement, XML, entity reference resolution, service anchors, redirects, noindex 404s and generator idempotence. Theme persistence/logo audit also passes.
- Compared against 765edd4: bodies and rendering assets match exactly; all 32 full-page baseline/new screenshot pairs are pixel-identical (eight pages × two widths × two themes; deterministic no-JS/reduced-motion captures).
- Mobile Lighthouse: Home 99 performance; Services and Growth 100 performance. All three score 100 accessibility, best practices and SEO; CLS/TBT are zero. LCP is 1.9s Home, 1.5s Services and 1.5s Growth. No regression against acceptance thresholds. No external indexing/account action was submitted.

## 2026-10-29 — NUANSE Studio portfolio addition

- Added NUANSE Studio as File 07 in Websites & Systems, using the existing card, project-detail, and live-site link format.
- Used the supplied copper monogram unchanged on a warm cream panel, respecting its original 128 × 184 dimensions.
- Added the studio to the Home and website-collection client strips and the B2B filter. Kept the curated overview selections unchanged.
- Project copy reflects the publicly visible studio website: editorial presentation, selected work, services, and the brand audit flow. No performance claims added.
- Validation: live site returned HTTP 200; project checks passed with 22 matching content blocks; no overflow at 390 or 1440 pixels; direct project links and viewer controls worked; page and viewer accessibility scans returned no violations; no browser runtime errors.
- Previous collection work was committed and pushed before this addition. Generated preview captures remain untracked.

## 2026-10-29 — Work collections and logo gallery

- Added ten logo identities, with separate Brave Sheep and MONA Coffee artwork; excluded the studio mark from the collection.
- Restructured Lab into a curated overview with dedicated Websites & Systems and Logos collections. Added collection navigation and preserved earlier project and logo bookmarks.
- Added selected logos to Home, an accessible enlarged viewer, and restrained scroll reveals. Updated metadata, sitemap, and QA coverage for the collection routes.
- Recorded the broader direction, with Brand Kits and Digital Growth & Strategy awaiting content review.
- Validation: project checks passed; all three collection routes checked at 390, 768, and 1440 pixels without overflow; project filters, legacy links, and logo keyboard controls passed; accessibility scans reported no violations on the three collection pages.
- Visual review caught an inherited absolute-positioning rule on overview brand panels; scoped positioning fixed it before the final checks.
- Added repository workflow rules for focused commits, regular pushes, clear logs, and excluding generated preview captures.

## 2026-10-03 — Plan

- Read `arc-labs-brand.zip` (README, styles.css, script.js, index.html, components/) and the FINAL PLAN.
- Environment check: Node 22, npm registry reachable, Playwright Chromium at `/opt/pw-browsers`, ffmpeg present.
- **Failed:** all four client sites return a proxy 403 (`connect_rejected`) — the environment's network policy only allows package registries. Logged in TODO.md; placeholder plates stay.
- No Vercel credentials in the environment. Logged in TODO.md.
- Wrote PLAN.md.

## 2026-10-03 — Stack revision

- Brief revised from Astro to plain HTML/CSS/vanilla JS, no build step. Removed the Astro scaffold (config, tsconfig, npm deps); kept the ported stylesheet as `css/styles.css` (font and cursor paths updated). `package.json` now holds dev-only tools (Playwright, axe, Lighthouse, sharp, html-validate).
- Rewrote PLAN.md for the new stack.

## 2026-10-03 — Step 1: setup + global elements

**Built:** folder structure; `css/styles.css` (tokens unchanged + `.ink`, margin note, file stamp, toggles, cursor, nav/menu/footer/consent); `js/arc.js` (engine ported to an ES module, plus `spanPathTo` and `onceInView`); `js/main.js` (theme + motion prefs, nav, menu dialog, cursor + lagging tag, copy); `js/analytics.js` + `js/config.js`; cursor SVGs (arrow, link, drag); five page shells; dev server; QA scripts (`pages`, `validate`, `tokens`, `shell`, `keyboard`).

**Tested:** html-validate (5/5 valid) · shell drift + mark byte-identical · Playwright 5 pages × 390/768/1024/1440 (no console errors, no overflow) · keyboard suite `shell` 21/21 (skip link, theme + motion toggles and persistence, menu open/trap/Esc/focus return, touch → no cursor, /elements always Ink).

**Failed → fixed:**
- html-validate: lowercase doctype + `role="list"` flagged → rules disabled (both deliberate); phone numbers → `&nbsp;`.
- Approach/Process marked `aria-current` on Home (empty key matched empty current) → fixed.
- `[hidden]` buttons still visible (`.toggle` sets display) → global `[hidden]{display:none!important}`.
- 404 page's own 404 status reported as a console error → QA ignores the navigation's status; resource 404s still fail.
- Token check matched class names (`.btn--ghost:`) → regex tightened. Twelve tokens are not yet used; they are consumed by later steps or removed before final QA.

Screenshots: `qa/01-shell/`.

## 2026-10-03 — Step 2: Home hero

**Built:** H1 with node stops (one word per line < 640px, one line above, fitted to the content width); lead + sub line + buttons; Lift figure with labels; `js/home.js` hero: `ARC.signature` on load, Grow node drag via pointer capture with the span recomputed live (`spanPathTo`), spring back with an ease-out (no overshoot) to the exact prototype rest path; stamp with the mark at the centre under the figure's bottom corner. Pre-paint `motion` class so draw-in starts hidden (no flash), never set under reduced motion.

**Tested:** hero suite 6/6 (reduced → complete first frame; rest path = prototype `M40 272 A 280 214 0 0 1 600 272`; drag changes the span; tag reads "Drag"; springs back; no errors) · pages 5 × 4 widths pass · html-validate · shell.

**Failed → fixed:**
- At 1440 the headline broke before a node stop (inline-block = break opportunity) → `nowrap` per word, fit ratio 8.35 → 8.7.
- Stamp covered the Build anchor and label → moved below the figure's bottom corner.
- A fix block from step 1 never ran (`grep -c` returned 0 and stopped the `&&` chain): `[hidden]` rule, footer list alignment, wordmark size → applied and verified.
- Footer wordmark ignored page margins → aligned to `.wrap`.

Screenshots: `qa/02-hero/`.

## 2026-10-03 — Step 3: Lab File dialog + Home Lab preview

**Built:** `data/content.js` (six files, six elements, combinations, `resultFor()`); Home 02 Lab preview (label, heading, body, client strip marquee, three featured cards — Velmont large, The Possah tall, Zingara wide — annotation "This one's live → velmontdesign.com" joined by an arc ending in a node, margin note, View all files); Lab card (frame + grey dots, placeholder plate with TODO for real media, FILE/STATUS stamp straddling the frame edge, hover recording support for when media exists); `js/lab.js` Lab File dialog (native `<dialog>`, Ink, arch clip-path from the card 600ms and back, record rows with Formula as a small ARC, Desktop/Mobile tabs with arrow keys, drag-to-scroll, Visit live site, Previous/Next, swipe, Esc/close/outside click, focus return, `#file-<slug>` read/written, `file_opened` event). `scripts/qa/content.mjs` checks HTML text against the data file.

**Tested:** dialog suite 17/17 · content check · html-validate · shell · pages 5 × 4 widths. Visual: arch mid-rise from the clicked card; dialog at 390 and 1440.

**Failed → fixed:**
- Viewer had a fixed height → empty band under short placeholders; now `max-block-size`.
- Annotation pushed File 01 below File 02 → positioned above the frame.
- Stamp covered plate text at 390 → moved to straddle the frame's bottom edge.
- Plan gives a Protocol only for Velmont → the row is omitted for the other five (DECISIONS D9, TODO T9).

Screenshots: `qa/03-lab-dialog/`.

## 2026-10-03 — Step 4: /lab

**Built:** page head (label, H1, intro), client strip, filter (All · Interiors · Fashion · Food · Fitness · B2B as `aria-pressed` buttons, underline on active, FLIP re-order + fade 400ms, live-region count, `filter_used` event), six-file grid (large, tall, two staggered pairs; filtered view becomes an even two-up), closing CTA with margin note, Lab File dialog.

**Tested:** filter suite 8/8 (keyboard filter, pressed state, announcement, event, reset, `/lab/#file-aivora-india` on load, no live link without a URL) · content check 9 blocks · html-validate · shell · pages 5 × 4 widths.

**Failed → fixed:** no space between the grid and the closing band → section bottom padding · files without a URL showed "aivoraindia" in the browser chrome (reads like a domain) → plain name · test selector collided with cards' `data-filter` → scoped.

Screenshots: `qa/04-lab/`.

## 2026-10-03 — Step 5: Elements

**Built:** /elements (always Ink): six accordion rows (number · symbol tile · name · line · +; button with `aria-expanded` + `role="region"` panel; one open at a time; + turns into a close mark; 400ms height; large faint symbol behind the row on hover; cursor tag Expand/Close; `#<slug>` opens a row; `element_opened`). Panels rendered from `data/content.js`: mini-demo, What it solves, What's included, Works well with (links open that row), Related work (opens the Lab file in the dialog), How it works, Start this project (`/?need=<slug>#contact`). Mini-demos: frame assembles · Add to cart ticks a live counter · message bubble · map pin drops onto a result · three bars grow · before/after range slider (keyboard operable); each plays once, complete when reduced. Combinations strip (five small ARCs, symbols as anchors, result on top → prefilled Contact). Closing CTA. Home 03 preview rows → `/elements/#<slug>` (symbol grows on hover, tag "Open").

**Tested:** elements suite 18/18 · content check 21 blocks · html-validate · shell · pages 5 × 4 widths.

**Failed → fixed:** Redesigns "after" layer content sat left of the split → spread across the width · "Mix and match." overlapped the lead below 1024px → static there · combinations single-column on phones → two-up.

Screenshots: `qa/05-elements/`.

## 2026-10-03 — Step 6: Approach, Process, Contact

**Built:** 04 Approach — philosophy lines (static) beside the mark drawn as a measured figure (u = node Ø: anchors 3.3u apart, rest 2.0u up, stroke 0.32u, dimension lines 1u / 3.3u / 2.0u, Design · Build · Grow labels); the span draws once in view (700ms), nodes pop, dimensions fade; studio copy; business types set very large, each opening its Lab file (Restaurants → Zingara, Interior companies → Velmont, Fashion labels → The Possah, Fitness studios → Fitness Garage, B2B firms → Assetly). 05 Process — five steps on one hairline with a node per step, the line draws once in view (700ms), vertical on < 1024px, margin note. 06 Contact (Ink) — heading + four lines + lead; email and phone set large as copy buttons (cursor tag "Copy"); WhatsApp us; margin note; form (Name · Business · Email · Phone · six chips · Budget · Message), honeypot `_gotcha`, Turnstile slot (loads only with a site key), inline validation with focus to the first error, Formspree POST → "Thanks, we'll be in touch." (mailto fallback when no form ID), `enquiry_sent`. Chips: two selected → a span joins them (400ms draw) and the plan's result word appears above; prefill via `?need=`.

**Tested:** contact suite 15/15 (prefill, result words, keyboard chips, validation + focus, clipboard, WhatsApp, Formspree POST via stubbed config + endpoint, success state, event) · html-validate · shell · content · pages 5 × 4 widths.

**Failed → fixed:** technical figure's "Build" label collided with the 2.0u dimension → dimension moved out; units no longer uppercased · on phones the chip connector crossed chips on the row between → chips now sit on an opaque ground above the line · html-validate flagged the shared checkbox name and `role="list"` on `<ol>` → both are intended; rules configured.

Screenshots: `qa/06-approach-process-contact/`.

## 2026-10-03 — Step 7.1–7.4: 404, privacy, SEO, analytics

**Built:** 404 ("This page didn't land." + Back to home; the top node slides down the span's right side, leaves it, and hops back over the outside to rest on the apex — 1200ms, once, none when reduced). Privacy page (plain-language draft, TODO T10). `scripts/og.mjs` renders three 1200×630 OG images (Ink, mark + lockup, "Design. Build. Grow." with node stops, page label) and the icon set (favicon.ico 16+32, apple-touch-icon 180, 192/512 + maskable) from the untouched mark path. `sitemap.xml`, `robots.txt`, `site.webmanifest`, `scripts/set-domain.mjs`, `vercel.json` (no install/build, trailing slashes, cache + security headers), `.vercelignore` (dev files never deployed). Analytics consent banner (only when a GA4 ID is set), Cookie settings in the footer, Plausible switch.

**Tested:** `scripts/qa/og.mjs` — every page has unique title/description, canonical, og:title/description/url/image/alt, `summary_large_image`; images are absolute, exist and are 1200×630; JSON-LD parses · analytics suite 11/11 (no tracker without an ID; banner; Allow → GA4 loads and `filter_used` reaches `dataLayer`; choice remembered; decline → nothing loads).

**Failed → fixed:** the 404 hop back cut through the arch (a node crossing the span) → control point moved up and out · OG images rendered in a serif fallback (`setContent` on about:blank made the font requests cross-origin) → render from the dev server's origin · OG footer used my own wording → the plan's services line · OG headline touched the right margin → 122px.

**Not verifiable here:** live preview in WhatsApp / LinkedIn / X debuggers needs a public URL (after deploy).

## 2026-10-03 — Step 7.5: deploy prep + media pipeline

**Built:** README (setup, config, adding a project/element, replacing media, share images, QA, deploying). `scripts/media/capture.mjs` (status check, fonts/images settled, pop-ups dismissed, desktop/mobile viewport + full page, ~11s smooth-scroll recording). `scripts/media/process.mjs` (AVIF + WebP 1x/2x with the top kept in frame; MP4 H.264 + WebM VP9, muted, no audio, ≤ 1.5MB with CRF stepping; poster from 1s; wires `data/content.js`, the Lab cards and File 01's poster preload; idempotent).

**Tested (offline, on synthetic captures of this site in a scratch copy):** outputs created; `ffprobe` shows video streams only; MP4 805KB, WebM 566KB; content.js and both pages wired; html-validate + content check still pass; second run changes nothing; card poster and the dialog's Desktop recording render with no console errors.

**Failed → fixed:** comment regex stopped at a `>` inside the TODO text · a lazy match crossed into the next card on re-run and replaced its plate → match confined to the card's `<article>`.

**Not done:** real captures — client sites are unreachable from this environment (TODO T1).

## 2026-10-03 — Step 7.6: full QA

| Check | Result |
|---|---|
| html-validate (5 pages) | 0 errors |
| Shared nav/menu/footer identical · logo byte-identical | pass |
| HTML ↔ `data/content.js` | 21 blocks match |
| Share previews (titles, descriptions, OG 1200×630, `summary_large_image`, canonical, JSON-LD) | all pages complete |
| Unused CSS tokens | 0 (95 defined, all used) |
| Playwright 5 pages × 390/480/768/1024/1200/1440 × Cream / Ink / reduced motion | 90/90 — no console errors, no overflow (`qa/final/`) |
| Behaviour + keyboard suites (shell, hero, dialog, filter, elements, contact, analytics) | 96/96 |
| axe (WCAG 2.0/2.1 A+AA + best practice), 9 states × Cream/Ink | 0 violations (`qa/final/axe.json`) |
| Lighthouse mobile `/` · `/lab/` · `/elements/` | Perf 99 · 100 · 99; A11y, Best Practices, SEO 100; LCP 1.6 / 1.5 / 1.7s; CLS 0 / 0.002 / 0; TBT 0 (`qa/final/lighthouse_*.json`) |
| JS per page (gzip, all modules + inline) | 7.8–21.3KB (budget 60KB) |
| Internal links + anchors | 47/47 |
| External links | 403 from this environment's egress proxy for every host — re-check on the live URL |

**Failed → fixed:**
- axe: two placeholder plate accents under 4.5:1 → darkened (D17); /lab jumped h1 → h3 → hidden "All files" h2; viewer scroller had `aria-label` without a role → `role="region"`.
- Lighthouse first run: Perf 96–97, LCP 2.3–2.4s, flagged document latency — the dev server sent uncompressed files. Added gzip (as Vercel does): Perf 99–100, LCP 1.5–1.7s. Remaining hints are "unminified CSS/JS" (no build step, by design) and the single render-blocking stylesheet.
- Link checker read `theme-color` values as anchors and treated the 404 page's own 404 as broken → fixed in the checker.
- 8 unused brand tokens removed from the shipped CSS (D16).

## 2026-10-03 — Stop point

Steps 1–7.6 complete and pushed. Blocked, with next steps in TODO.md: 7.7 client media capture (network policy blocks the client sites) and 7.8 deploy + live verification (no Vercel credentials).

## 2026-10-03 — Revision (client feedback)

Built (one commit each, pushed):
- Brand assets saved unchanged in `brand-assets/` (fetch script blocked by the network; logos supplied by hand).
- Copy: hero "Websites and digital systems for businesses ready to grow online." / "Every page has a purpose."; Lab heading "Each one shaped by how the business works."; Process heading one sentence per line.
- Cursor: standard shapes in brand colours (D22).
- "This one's live" note on every live card; Assetly and Aivora India URLs; client strip names link to their files.
- Elements: Custom Systems demo was blank (bars sized against an auto-height grid row) → rebuilt as an enquiry board; Digital Presence rebuilt as a local search.
- Lab file: Mobile preview removed everywhere; Visit live site above the preview; preview opens the site (D20).
- Brand panels replace the placeholder plates (D18).
- Approach: annotated website plan replaces the measured mark.
- Hero: full stops fly into the ARC, tighter spacing, stamp removed, "Drag me" hint until the first drag (D19, D23).

Tested:
- Found while reviewing: earlier full-page screenshots were taken before once-in-view drawings ran, which hid the blank demo. `pages.mjs` now scrolls each page first and fails if a drawing has not played; `keyboard.mjs` checks every demo shows content.
- html-validate 0 errors · shell identical, mark untouched · content 21/21 · tokens all used.
- Pages: 5 × 6 widths × Cream / Ink / reduced = 90/90, no console errors, no overflow.
- Keyboard + behaviour: 104/104. axe: 0 violations.
- Lighthouse mobile: Performance 99 / 99 / 99, A11y/BP/SEO 100; LCP 1.8 / 1.8 / 1.7s; CLS 0 / 0.002 / 0; TBT 0.
- JS: 7.8–22.2KB gz per page. Internal links pass; external links 403 from this environment's proxy.
- "Elements row numbers flush left" turned out to be a screenshot crop; no change needed.

## 2026-10-03 — Revision follow-ups

- Approach: the measured mark is back (the website plan was reverted on review). It now always appears: 10% in-view threshold, visible before animating, and Home's sections start independently (D25). Checked with wheel scrolling at 1440 and 390.
- Hero → Lab gap reduced (hero bottom padding 2rem; Lab preview top padding up to 6rem).
- /elements: Ink switch shown; defaults to Ink, can switch to Cream (D24). axe 0 violations in both.
- check ✓ · keyboard/behaviour 104/104 · axe 0.


## 2026-10-29 — Logos, Lab collections, NUANSE (backfill)

Logged after the fact; details are in the commits. Ten logo identities added (`/lab/logos/`). Lab split into an overview and collection pages (`/lab/websites/`, `/lab/logos/`) with old bookmarks kept. NUANSE Studio added as File 07. Pushed as `01e6ac4` and `65992db`.

## 2026-10-29 — Digital Growth & Strategy collection

**Built:** `/lab/digital-growth/`, in four parts with copy agreed in review: Brands we work with (Iconic Bengaluru, Svojas, The Shallot Kitchen), Mass campaigns, SEO, Going online.
- Brand work: profile captures for Iconic Bengaluru and The Shallot Kitchen (`assets/growth/`); three live Svojas posts (Instagram's official embed) and the live svojasshop.in in a frame. Both load only when scrolled near. The work turns from greyscale to colour as it reaches the reader.
- Mass campaigns: choosing Creators, Colleges, On the ground or Collaborations sends one launch card out to that channel's pages (decorative panel, `aria-hidden`; the text carries the content).
- SEO: the search field types "biryani near JP Nagar" once; Maps / website / across the web; how it runs.
- Going online: six steps; the rule fills and headings brighten as the reader passes them.
- Lab overview gets a third collection; collection nav, sitemap, QA page lists and privacy (Instagram and store embeds) updated. `js/growth.js` respects Reduce motion.

**Tested:** `npm run check` passes (8 pages) · 1440 / 768 / 390: no console errors, no horizontal overflow, embeds and store render · axe 0 violations at load and after scrolling (third-party frames excluded).

**Failed → fixed:** svojasshop.in returned 403 in the test browser — CloudFront blocks the headless user agent; with a normal one it serves 200 inside the frame · axe flagged dimmed steps and faded visuals → steps now change heading colour only, visuals change saturation only · `sed` turned `lab/index.html` to LF and the shell check reported drift → line endings normalised · campaign panel cramped on phones → stacks vertically there.

**Not verified:** Instagram profile pages cannot be embedded (`X-Frame-Options: DENY`), hence the captures. No results or metrics are shown yet; they will sit beside each brand once analytics are supplied.

## 2026-10-29 — Brand Kits collection

**Built:** `/lab/brand-kits/` under “One identity. Many surfaces.” Two complete supplied systems, Cub & Co and SanDune, with their own chapter styling inside the ARC shell. Cub & Co has 13 approved selectable colourways (click, arrows, Home/End and pointer drag), real specimen fonts loaded near the chapter, patterns/icons, packaging and print/social applications. SanDune uses cropped client boards, a colour/line system, secondary marks, packaging, marketing and desktop/phone store concepts. The original 46 Cub & Co assets are byte-identical by SHA-256. SanDune has AVIF/WebP responsive sources and a repeatable conversion script; no PNG originals are committed.

**Integrated:** Brand Kits is collection 03, Digital Growth becomes 04; all five Lab menus, overview previews, metadata/CollectionPage breadcrumbs, sitemap and QA lists updated. CTA is `/#contact`; Smith & Wesson stays in Logos. Existing Digital Growth follow-up commits were preserved. Screenshots/reports live in ignored `qa/brand-kits/`.

**Tested:** `npm run check` passes (9 valid pages; shared shell/mark unchanged; content, metadata and tokens pass). Pages: 36/36 across 390/768/1024/1440, no console errors, failed local responses or horizontal overflow. Existing keyboard/behaviour suite 107/107. New collection suite passes swatch keyboard/drag input, sticky rail, store hover/focus, site reduced-motion toggle, system reduced motion at all four widths, and complete no-JavaScript rendering. axe: zero violations across all pages/themes and after scrolling Brand Kits. Internal links: 232/232. Brand Kits JS: 9.8 KB gzip; page images at 1440 px: 982 KB (below 1.2 MB). Lighthouse mobile: Lab and Brand Kits Performance 99, Accessibility/Best Practices/SEO 100; Brand Kits LCP 1.7 s, CLS 0, TBT 0.

**Failed → fixed:** fractional SVG viewBox dimensions converted to integer HTML dimensions; copied structured data replaced with Brand Kits metadata; fixed chapter labels inheriting theme colours and made the store viewport keyboard-focusable. Stray diff characters in the first CSS draft prevented mobile rules from applying; removed, then checked all widths. Final visual pass split dense SanDune boards into individual crops and removed long production notes from marketing panels. OS reduced motion is handled locally as well as the site toggle. The no-JavaScript QA case now avoids in-page timers, which do not run with JavaScript disabled. An initial Lighthouse run returned no timing data; an isolated rerun completed with no warnings or audit errors.

**External check:** Svojas store still returns 403 to the link checker; the existing normal-user-agent embed handling remains unchanged. Other external links returned 200.

## 2026-10-29 - Brand Kits closing summaries

Removed the closing statement and kit inventory from both Cub & Co and SanDune, along with their unused summary styles. Validation: `npm run check` passes.

## 2026-10-29 - Growth editorial presentation

Rebuilt Digital Growth as open editorial chapters: section index, separate brand openings and Svojas social sequence, numbered campaign rows, spacious SEO areas and ongoing process, and a six-step launch sequence. All three social posts remain available at every width. Copy is shorter and search claims are qualified. Search typing finishes once; local motion respects OS and site preferences. Existing media, links and brand facts retained.

Validation: static/content/shell checks pass; keyboard 107/107; axe zero violations; 236 internal links resolve; Growth JavaScript 9.7 KB gzip. Growth-specific checks pass in both themes at 390/768/1024/1440, including blocked embeds, keyboard controls, completed search, OS reduced motion and no-JavaScript content. Live embeds checked at all four widths. Mobile Lighthouse: Performance 99, Accessibility/Best Practices/SEO 100, LCP 1.7 s, CLS 0. The initial page run reported a third-party report-only CSP diagnostic; the QA watcher now excludes that exact browser warning, and live Growth retests pass.

## 2026-10-29 - Services and brochure alignment

**Built:** /services/ now contains four flexible Elements (Establish your presence, Get found, Reach the right people, Convert & grow), followed by nineteen individual Capabilities. Existing six capability slugs and demonstrations remain; new capabilities use static native details with useful text. Possible scope is described without fixed inclusions or commercial promises. Each Element links to its capabilities and supported portfolio work or clearly labelled approaches. Lab remains the separate work portfolio.

**Aligned:** Home now introduces design, technology and growth, previews the four Elements and links to individual Capabilities. The studio process is Understand, Strategize, Create & Build, Improve & Grow; historical project-specific process descriptions are unchanged. Navigation, footer, metadata, structured data, social previews, sitemap and QA lists use Services. The direction document records the agreed architecture and terminology; README documents maintenance and enquiries.

**Compatibility and enquiries:** Permanent /elements and /elements/ redirects are configured for Vercel and the local server, with a static fallback. Browser fragments and query strings survive. Existing need= links still select capabilities; element= records a broader direction independently. Optional choices are grouped in disclosures, with selected groups opened on arrival. Email and Formspree include both the stable selections and readable names; unknown values are ignored. Submission tests intercept requests and send no actual enquiry.

**Validation:** npm run check passes (10 HTML files including the redirect fallback; shared shell and mark unchanged; 37 content blocks and metadata/tokens match). All 72 responsive page/theme/width combinations pass across 390/768/1024/1440 in Cream and Ink. Keyboard/behaviour: 95 passed; the hero suite was repeated after the hint correction and passes 6/6. Axe reports zero violations across pages/themes and interactive states. All 274 internal links resolve; JavaScript stays under 60 KB gzip on every page (Services 18.7 KB). The Services suite passes all nineteen capability details and the six established demos, both themes at all four widths, no-JavaScript reading, all six legacy bookmarks, independent/combined enquiry links, unknown values, email contents, and mocked failed/successful Formspree submissions. OS/site motion preferences also settle demonstrations changed mid-animation.

**Visual and performance:** Reviewed the updated Growth chapters and Services/Home sections at desktop/phone sizes, plus page/theme/width overview captures. Mobile Lighthouse: Home 99 Performance, Services 100, Growth 100; all three Accessibility/Best Practices/SEO 100. LCP: 1.9 s / 1.5 s / 1.2 s respectively; CLS and TBT 0 throughout. An initial Home Accessibility 97 was traced to the existing Drag me hint fading through low contrast; the hint now appears at full contrast and hides on drag, and Lighthouse passes 100. Fixed an orphaned headline stop on mobile and retained all three social posts at intermediate widths.

**Limits:** Svojas still returns 403 to the external link checker's user agent; its existing browser preview handling and outbound store links are retained. Public deployment was not verified. Generated captures/reports remain ignored; tracked baseline axe output is restored and local Brand Kits planning files remain untouched.

## 2026-10-29 - Persistent theme and search identity

**Theme:** Cream/Ink now persists in local storage as arc-theme and is applied before paint on all nine public pages. Ink remains the first-visit fallback. Current-page controls, browser-back restores, cross-tab updates and the browser theme colour stay in sync. Blocked storage is handled without throwing; motion remains page-local. Updated the privacy page, direction notes, decisions and preference QA to match.

**Search identity:** The supplied logo images were visible and reachable; the existing favicon ICO only contained 16/32px images and the SVG used a non-square viewBox and theme-dependent colours. Added a stable opaque 96px PNG favicon, 48/96px ICO layers, and a square opaque SVG using the unchanged ARC mark. All pages declare the PNG/ICO/SVG variants. Home Organization.logo now also declares contentUrl and PNG encoding; the existing 512px logo remains. Updated the web manifest to the broader Services positioning. The asset generator reproduces every new favicon variant.

**Verified:** npm run check passes. Shared keyboard/shell checks: 24/24. The new theme-seo suite passes Cream and Ink across every page and legacy redirect at 390/1440, refresh, cached-history restores, cross-tab synchronisation, invalid settings and blocked storage. All eight sitemap URLs resolve with correct canonicals and structured data, Services is included and the legacy Elements URL is excluded. Crawler-style requests can load robots, the new favicon and the 512px logo; image dimensions and visible pixel variation pass. Before this change, the public Services page, current sitemap, robots and existing logo assets already returned 200.

**Google boundary:** There is no connected Search Console session/API in this workspace, so no account indexing status or reindex submission is claimed. Google must recrawl the homepage and icon, and displaying the favicon remains Google's decision. A repeatable deployed audit is available as node scripts/qa/theme-seo.mjs --live.
