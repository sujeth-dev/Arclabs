# Redesign: ARC in Motion

## Checklist

- [x] Brand kit in the repository
- [x] Route and asset audit
- [x] Design system, light and dark
- [x] Home, Work, four collections, client and project pages
- [x] Services and six service pages, Creators Rush, About, Contact, Privacy, 404
- [x] Media prepared from approved folders
- [x] ARC pattern cards in place of general photography
- [x] Search metadata, structured data, sitemap, old addresses
- [x] Client and project pages in each client's own brand
- [x] Page-by-page review of copy, motion, search and speed (LOOP.md)
- [x] Image and media audit (MEDIA-AUDIT.md)
- [x] Automated checks (results in LOG.md)
- [ ] Client approvals (TODO.md)
- [ ] Form delivery and analytics IDs
- [x] Branch pushed for review
- [ ] Owner reviews the preview deployment
- [ ] Owner approves release; merge to `main`
- [ ] Live checks after release

## Routes

| Old | New |
|---|---|
| /lab/ | /work/ |
| /lab/websites/ | /work/digital-experiences/ |
| /lab/logos/, /lab/brand-kits/ | /work/brand-identity/ |
| /lab/digital-growth/ | /work/social-campaigns/ |
| /elements/ | /services/ |

Vercel answers these with a permanent redirect. Old anchors and enquiry links still work.

## Design decisions

- **Ink and ivory only.** Colour comes from client work, so each client card stands out.
- **One shape language.** A point, the arc curve and rings make every illustration. Each service has its own: a quilt of mark parts for branding, an aperture for photography, pixels for web, a posting rhythm for social, a map of brand, creators and followers for Creators Rush, rising arcs for performance, a pin on rings for search.
- **Media has a job.** It proves work on work pages. It is not decoration.
- **Different from the old site:** direct routes replace the Lab metaphor, client stories lead, and pages are generated from one source.
- **Different from the reference agency site:** the layout, wording, artwork, motion and code are original and derive from the ARC mark.

Reviewed at 1440, 768 and 390 pixels.

## Removed

Code replaced by this version (recoverable from git): the old Lab, Growth, Services and Elements scripts, `data/content.js`, the old capture tools and their test suites. Older images remain in place until the owner approves a clean-up.
