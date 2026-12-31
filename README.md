# ARC Labs website

## Repository workflow

- Commit and push at completed, verified milestones; keep unrelated work in separate commits.
- Before starting a new feature, review and checkpoint completed work already in the working tree.
- Use concise, professional commit subjects describing the product change. Omit assistant/tool attribution, generated-by notices, promotional text, and unrelated commentary from commit messages and public copy.
- Update `LOG.md` with the date, changes, validation results, and known limitations. Record actual results, not assumed passes.
- Review staged changes before each commit. Keep credentials, machine-specific paths, temporary files, and generated preview captures out of new commits.
- Push normally after successful checks. Do not force-push or rewrite shared history without an explicit request.

## What this is

The public site at https://arclabs.live: Home, Work (four client stories, eight website projects and four collections), Services, Creators Rush, About, Contact, Privacy and a 404. Static HTML, CSS and JavaScript modules. Pages are generated on your machine and committed, so hosting needs no build step.

```
data/work.js           clients, projects and stories (source for /work/)
data/services.js       the seven services
data/capabilities.js   individual capabilities and old link names
data/media.js          generated: sizes of every still and film
scripts/site/pages.mjs page copy and layout
scripts/site/cards.mjs ARC pattern cards, banners and client logo cards
scripts/site/parts.mjs header, footer, pictures, films, page shell
css/styles.css         the design system and every page
js/                    theme, menu, filters, viewers, forms
media/work/            client photos, posters and films
assets/brand/          ARC mark, patterns and sketch shapes
```

Plan and checklist: `REDESIGN-PLAN.md`. History: `LOG.md`. Choices: `DECISIONS.md`. Open items: `TODO.md`. Current state and next steps: `HANDOFF.md`. Media list: `MEDIA-MANIFEST.md`.

## Working on it

Requires Node 22+; tools are for development only.

```bash
npm install
npm run serve     # http://localhost:4321
npm run build     # after any change in data/ or scripts/site/
npm run og        # share images
npm run media     # client media, needs the private source list in media/_raw/
```

Edit `data/` or `scripts/site/`, never the generated `index.html` files.

## Where pictures go

- Client photos, posters and films appear on that client's page, on Social & Campaigns, on Photography & Film and on the photography service page.
- Home has one film, the showreel, in the section about our shoots.
- Everything else uses `card()` or `banner()` from `scripts/site/cards.mjs`. Client tiles use the client's own logo, colours and pattern.
- `npm run qa:site` fails if a client photo appears on a general page.

## Configuration: `js/config.js`

| Key | Empty means |
|---|---|
| `formspreeId` | Forms open the visitor's email app |
| `turnstileSiteKey` | Hidden-field spam check only |
| `analytics.ga4Id` / `plausibleDomain` | No tracking and no cookie banner |

Change the domain with `node scripts/set-domain.mjs https://your-domain`, then build.

## Checks

```bash
npm run check         # generated files, HTML, metadata, CSS variables, internal links
npm run qa:site       # keyboard, menus, filters, viewers, old links, forms (mocked)
npm run qa:pages      # every page, 8 width and theme combinations (add -- --shots)
npm run qa:a11y       # axe in both themes
npm run qa:search     # metadata, structured data, sitemap, redirects (-- --live after release)
npm run qa:lh         # Lighthouse, mobile; run it on its own
npm run qa:js         # script size
npm run qa:links      # also requests outside links
npm run qa:indexnow
```

## Release and rollback

Vercel serves the repository as it is; `.vercelignore` leaves out the tooling and notes. Open a preview from the branch, check it with `QA_BASE=<preview address> npm run qa:pages`, then merge to `main` once the owner approves. To roll back, promote the previous deployment in Vercel, or revert the merge commit.

Search targeting and IndexNow: `SEARCH-STRATEGY.md` and `SEARCH-AUDIT.md`.

## What this is

The public site at https://arclabs.live: Home, Work (four client stories, eight website projects and four collections), Services, Creators Rush, About, Contact, Privacy and a 404. Static HTML, CSS and JavaScript modules. Pages are generated on your machine and committed, so hosting needs no build step.

```
data/work.js           clients, projects and stories (source for /work/)
data/services.js       the seven services
data/capabilities.js   individual capabilities and old link names
data/media.js          generated: sizes of every still and film
scripts/site/pages.mjs page copy and layout
scripts/site/cards.mjs ARC pattern cards, banners and client logo cards
scripts/site/parts.mjs header, footer, pictures, films, page shell
css/styles.css         the design system and every page
js/                    theme, menu, filters, viewers, forms
media/work/            client photos, posters and films
assets/brand/          ARC mark, patterns and sketch shapes
```

Plan and checklist: `REDESIGN-PLAN.md`. History: `LOG.md`. Choices: `DECISIONS.md`. Open items: `TODO.md`. Current state and next steps: `HANDOFF.md`. Media list: `MEDIA-MANIFEST.md`.

## Working on it

Requires Node 22+; tools are for development only.

```bash
npm install
npm run serve     # http://localhost:4321
npm run build     # after any change in data/ or scripts/site/
npm run og        # share images
npm run media     # client media, needs the private source list in media/_raw/
```

Edit `data/` or `scripts/site/`, never the generated `index.html` files.

## Where pictures go

- Client photos, posters and films appear on that client's page, on Social & Campaigns, on Photography & Film and on the photography service page.
- Home has one film, the showreel, in the section about our shoots.
- Everything else uses `card()` or `banner()` from `scripts/site/cards.mjs`. Client tiles use the client's own logo, colours and pattern.
- `npm run qa:site` fails if a client photo appears on a general page.

## Configuration: `js/config.js`

| Key | Empty means |
|---|---|
| `formspreeId` | Forms open the visitor's email app |
| `turnstileSiteKey` | Hidden-field spam check only |
| `analytics.ga4Id` / `plausibleDomain` | No tracking and no cookie banner |

Change the domain with `node scripts/set-domain.mjs https://your-domain`, then build.

## Checks

```bash
npm run check         # generated files, HTML, metadata, CSS variables, internal links
npm run qa:site       # keyboard, menus, filters, viewers, old links, forms (mocked)
npm run qa:pages      # every page, 8 width and theme combinations (add -- --shots)
npm run qa:a11y       # axe in both themes
npm run qa:search     # metadata, structured data, sitemap, redirects (-- --live after release)
npm run qa:lh         # Lighthouse, mobile; run it on its own
npm run qa:js         # script size
npm run qa:links      # also requests outside links
npm run qa:indexnow
```

## Release and rollback

Vercel serves the repository as it is; `.vercelignore` leaves out the tooling and notes. Open a preview from the branch, check it with `QA_BASE=<preview address> npm run qa:pages`, then merge to `main` once the owner approves. To roll back, promote the previous deployment in Vercel, or revert the merge commit.

Search targeting and IndexNow: `SEARCH-STRATEGY.md` and `SEARCH-AUDIT.md`.
