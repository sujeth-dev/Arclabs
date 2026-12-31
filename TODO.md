# TODO: needs the owner

## Before release

| Item | What is needed |
|---|---|
| Release approval | Owner reviews the preview, then approves the merge to `main`. |
| Client sign-off | Owner confirms client approvals and credits. Details are kept outside this repository. |
| Form delivery | Formspree form ID, and a Turnstile key if wanted. Until then forms open the visitor's email app. |
| Analytics | GA4 or Plausible ID. |
| Privacy page | Owner review, including how long enquiries are kept and how to ask for deletion. |
| Services | Confirm that each of the nineteen services listed is one ARC Labs offers. |
| Logo grid | Confirm the project behind the "Smith and Wesson" mark, or take it down. |

## Can follow

- Official Instagram addresses for Nook 43 and Quarter Stories.
- Creator content for Creators Rush and team photographs for About.
- New pictures, listed in order in `MEDIA-AUDIT.md`.
- Paid ads or search work to show on Performance Marketing and Google Setup & SEO.
- Approve removal of older images the site no longer uses (`MEDIA-AUDIT.md`).
- Open the five Instagram links and the Svojas shop link by hand. Those sites refuse automatic checks.

## Earlier list (October 2026, before the redesign)

Kept as history. The lists above replace it.

| # | Item | Blocking | What's needed |
|---|---|---|---|
| T1 | Client site captures (optional) | Nothing — cards now show each client's logo on their brand colour | Only if you also want real screenshots in the Lab file: the build environment cannot reach the client sites. Run locally `npm install && node scripts/media/capture.mjs && node scripts/media/process.mjs`. Missing brand files (favicons, Velmont light logo, Possah icon mark, Zingara wordmark) are listed in `brand-assets/RECEIVED.txt`. |
| T2 | ~~Assetly URL~~ | Done: https://assetly.lease | — |
| T3 | ~~Aivora India URL~~ | Done: https://www.aivoraindia.com | — |
| T4 | Vercel deploy | Live URL | No Vercel credentials here. Import the GitHub repo in Vercel (Framework: Other) or run `vercel --prod` — see README → Deploying. |
| T5 | Production domain | Canonical, OG URLs, sitemap | `node scripts/set-domain.mjs https://your-domain` (placeholder is `https://arclabs.vercel.app`) |
| T6 | Formspree form ID | Contact form delivery (falls back to the visitor's email app) | `formspreeId` in `js/config.js` |
| T7 | Cloudflare Turnstile site key | Spam challenge (honeypot is active already) | `turnstileSiteKey` in `js/config.js`; confirm your form endpoint verifies the token |
| T8 | Redesigns "Related work" | Elements row 06 | A project with a before/after |
| T9 | Protocol for files 02–06 | Lab pop-up record | Confirm each project's protocol (only Velmont's is in the plan) |
| T10 | Privacy page review | `/privacy/` | Plain-language draft; review before launch |
| T11 | GA4 measurement ID (or Plausible domain) | Analytics | `js/config.js` → `analytics`. Consent banner appears once an ID is set |
| T12 | Live verification | Final sign-off | After deploy: `QA_BASE=https://your-domain node scripts/qa/pages.mjs live`, `…/lighthouse.mjs`, `…/links.mjs` (client links could not be checked from here), and the LinkedIn / X / WhatsApp share previews |
