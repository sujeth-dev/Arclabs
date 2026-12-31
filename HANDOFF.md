# Handoff

State on 31 December 2026. Branch: `redesign/arc-in-motion`. The redesign is complete, every item in `LOOP.md` is done, all checks pass, and it is not released. `main` still holds the previous site.

## Read first

1. `README.md`: structure, commands, repository workflow
2. `REDESIGN-PLAN.md`: checklist, routes, design decisions
3. `TODO.md`: what is waiting on the owner
4. `MEDIA-AUDIT.md`: pictures to keep, replace and send
5. `DECISIONS.md` D37 onward, and the newest entry in `LOG.md`

`PLAN.md` and `ARC-LABS-DIRECTION.md` describe the earlier site. Keep them as history.

## Set up

```bash
npm ci
npx playwright install chromium
npm run build && npm run check
npm run serve        # http://localhost:4321
```

## Rules the owner has set

- Client photos, posters and films stay on work pages, the photography service page and the one Home showreel. Use a few chosen pieces, never repeats on a page.
- Each client page is in the client's own brand: logo, colours, lettering, pattern, then six pictures (`grid`) or up to three website screens (`screens`) from `data/work.js`. Keep the text to one line.
- Everywhere else use the ARC cards in `scripts/site/cards.mjs`. The site should feel like ARC Labs first.
- Ink and ivory only for ARC Labs. Colour comes from client work.
- Few, good pictures. Nothing with placeholder text, a past offer or a cut-off screenshot goes on a page.
- Few films. Cut-outs only for logos or inside a finished poster.
- No invented results, awards, reviews, staff or client claims.
- Nothing internal in the repository: prices, contacts, private folders or approvals.
- Commit messages: short, professional, about the product change only. No tool credits.
- Do not merge to `main`, deploy or submit real enquiries without the owner's approval.

## How to change things

- Edit `data/` or `scripts/site/`, then `npm run build`. Do not edit generated `index.html` files.
- `npm run media` only works on the owner's computer, where the original files are. Elsewhere, use the finished files in `media/work/`.
- After any visual change, look at 1440, 768 and 390 pixels in both themes.
- Run Lighthouse on its own; other work skews it.
- Client logos on Home: add the file and its size to `clientLogos` in `scripts/site/pages.mjs`, and make the one-tone version with `node scripts/media/client-logos.mjs`.
- The Nook 43 check is drawn as vector files in `assets/brand-kits/nook-43/`. `logoCard: true` on a website project shows its logo in grids instead of a screenshot.
- The Creators Rush map is `net()` in `scripts/site/cards.mjs`; its goals and wording are in `scripts/site/pages.mjs`.
- `npm run og` redraws the share images. Client pages use the client's own cover.
- `nook-43/menu-evening` in `data/media.js` and the Nook 43 table film cover were made from finished files, so add them to the private source list before running `npm run media`.

## Next steps

1. Review the preview deployment for this branch. It needs a Vercel login, so run the automatic checks on a local copy unless access is opened.
2. Make the owner's review changes.
3. Add the form and analytics IDs in `js/config.js` when supplied, and test on a preview.
4. The live site was last deployed from `update/collaborative-pages`, which this branch already contains. `main` has an older variant. Before release, bring in `main`. Expect conflicts in `LOG.md` and the old `lab/` pages: keep both log histories, and keep this branch for the pages.
5. After approval: merge, run `npm run qa:search -- --live`, check share previews, and add the result to `LOG.md`.

Rollback: promote the previous deployment in Vercel or revert the merge.
