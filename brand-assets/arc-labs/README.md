# ARC Labs

ARC Labs is a Bengaluru creative, marketing and technology agency. We design the brand, build what runs it and grow it in the market, as one team. This brand kit is the ARC in Motion identity, approved on 30 December 2026: the same ARC symbol and the same Design. Build. Grow. method, set in ink and ivory, with bold editorial type, patterns built from the arc and a hand-drawn layer on top.

## The idea: the mark is the method

The ARC symbol is three points and one curve. The two lower nodes are Design and Build, the two anchors that hold everything up. The arc is the work that joins them. The top node is Grow, the part that lifts off. Every pattern, doodle and animation in this kit is made only from those parts.

## Personality

| Trait | What it means | Sounds like |
| --- | --- | --- |
| Bold | Big type, few words, two colours. We say the thing. | "Design. Build. Grow." |
| Strategic | Every idea starts from how the business actually works. | "The right solution starts with the right problem." |
| Experimental | We try formats before we settle: motion, sketch type, odd crops. | "What if the menu was the website?" |
| Sophisticated | Restraint does the work: space, ink and ivory, nothing extra. | "Small marks. Distinct identities." |
| Approachable | Plain words, quick replies, no agency jargon. | "What is your next step?" |

## Voice and tone

Carried over from the first ARC kit and still true.

- **Confident, not loud.** State what ARC does plainly. No exaggeration, no hype.
- **Outcomes over features.** Lead with what the customer gets, not the tool used.
- **Simple over technical.** Business owners read this, not developers. Skip jargon.
- **Concise.** Short sentences. If a line can be cut, cut it.
- **Avoid:** "cutting-edge", "revolutionary", "world-class", "best-in-class", unexplained acronyms, long paragraphs, and any result or number we cannot show.

Lines in use today, from arclabs.live: "Design, technology and growth for the next stage of your business." · "One team, from the first impression to the next big step." · "Real sites. No mock-ups." · "Let's build what's next."

## Visual foundations, in one look

- **Colour:** ink `--ink` and ivory `--ivory` only. No accent colour. Panel `--panel` and rule `--rule` support them. Roughly ink 50, ivory 40, panel and rule 10 across a body of work.
- **Type:** Inter Tight ExtraBold for display, set large and tight. Inter for text. Kalam for short hand notes only.
- **Shape:** square corners for layouts and cards (`--radius-0`), pill buttons (`--radius-pill`).
- **Patterns:** six, all from the arc and the node: arc tiles, supergraphic, halftone arc, contour, construction, arcade.
- **Hand layer:** doodles and sketch type, one to three per layout, never circling words.
- **Motion:** the logo is sketched by hand, then built clean. One easing curve, `cubic-bezier(.22, 1, .36, 1)`.

## Where things are

Each part has its own section in this kit: Logo, Colour, Typography, Patterns, Doodles, Motion, Photography, Applications and Files. The Assets tab holds every logo, pattern, doodle and template as SVG, PNG and PDF. The full set of source files, fonts and templates sits in the project folder `design/arclabs/brand-kit/` and in the zip `ARC-Labs-brand-kit-v2.zip`.


# Logo

The ARC symbol stays exactly as it was. The vector master in this kit was rebuilt from the original logo file: three circles and one arc, matched to it with about 98% overlap, cleaned of the wobble in the old traced edges. Proportion stays 1.408 : 1 on its canvas.

## The family

| Version | Use it for | Files |
| --- | --- | --- |
| Symbol | Avatars, favicons, small spaces, crops | arc-symbol-ink / -ivory |
| Horizontal lockup | Website header, documents, email signatures | arc-labs-lockup-horizontal-ink / -ivory |
| Stacked lockup | Square formats, posters, merch | arc-labs-lockup-stacked-ink / -ivory |
| Signature | Covers and closing slides, with Design. Build. Grow. | arc-labs-signature-ink / -ivory |
| Sketch mark | Informal moments only: social posts, merch, notes | arc-sketch-mark-ink / -ivory |
| App icon and favicons | Profile pictures, browser tabs, home screens | arc-app-icon-rounded / -circle / -square, favicon set |

The wordmark is "ARC Labs" in Inter Tight Bold, tracking −2%, converted to outlines. The cap height of the wordmark is 62% of the symbol's height, and the gap between them is 30% of the type size.

## Colour

- Ink on ivory, or ivory on ink. Nothing else.
- The mark is never coloured, filled with a pattern or put on a gradient.
- On photography, use ivory on the darkest calm area of the picture, or don't use the mark.

## Clear space and size

- Keep clear space equal to one node's radius on every side.
- Minimum width: 18 px on screen, 12 mm in print for the symbol; 80 px and 25 mm for the horizontal lockup.

## Never

- Rotate, flip, skew or stretch the mark off 1.408 : 1.
- Add shadows, outlines, glows or effects.
- Draw doodles on, around or through the master mark.
- Use the sketch mark on signage, invoices, contracts or the website header.


# Colour

Ink and ivory only. There is no accent colour: contrast comes from scale, space and the hand-drawn layer. That keeps ARC calm next to loud client work, and lets each client's own colours lead when we show their projects.

| Token | Hex | CMYK starting point | Use |
| --- | --- | --- | --- |
| `--ink` | #17181A | C12 M8 Y0 K90 | Dark grounds, all text on ivory, the mark on light grounds |
| `--ivory` | #F1EEE5 | C0 M1 Y5 K5 | Light grounds, text and the mark on ink |
| `--panel` | #E8E4D9 | C0 M2 Y6 K9 | Raised surfaces on ivory, merch fabric, quiet bands |
| `--rule` | #D5D1C6 | C0 M2 Y7 K16 | Hairlines and dividers on ivory |
| `--ink-muted` | #8B8C90 | | Secondary text on ink |
| `--ink-faint` | #5B5C61 | | Hairlines on ink, never text |
| `--ivory-muted` | #6E6C66 | | Secondary text and captions on ivory |
| `--ivory-faint` | #9A978E | | Decorative marks on ivory, never text |

The CMYK values are converted from the screen colours. Proof them with your printer before a run. For large ink areas in print, ask for a rich black so it doesn't look grey, and keep small text at 100% K. Ivory can also be a warm uncoated paper instead of a printed tint. No Pantone matches are set yet; match them on press from a swatch book.

## Pairs that pass

- Ink on ivory: about 15 : 1. Ivory on ink: the same.
- `--ivory-muted` on ivory: about 4.5 : 1, just enough for captions at 13 px and up.
- `--ink-muted` on ink: about 5.3 : 1, fine for secondary text.
- `--ink-faint` and `--ivory-faint` are under 3 : 1: hairlines and decoration only.

## Grounds

The kit has two grounds, set as themes: Ivory ground and Ink ground. Semantic tokens follow the ground: `--ground`, `--text`, `--text-muted`, `--hairline`, `--surface` and `--mark`. Build with those, and a layout flips between ivory and ink without changes.


# Typography

Three faces, each with one job. All three are free Google Fonts under the Open Font License, and the font files are in the kit folder `07-fonts`.

| Face | Job | Weights |
| --- | --- | --- |
| Inter Tight | Display: headlines, big numbers, the wordmark | ExtraBold 800 for headlines, Bold 700 for the wordmark and titles |
| Inter | Text: body copy, labels, captions, interface | Regular 400, Medium 500, SemiBold 600 |
| Kalam | Hand notes of two to five words, next to doodles | Regular 400 |

Inter Tight replaces Inter Display from the first kit. It is the same family drawn tighter for very large sizes, so the change reads as a step up, not a break. Kalam comes from the Indian Type Foundry.

## Scale

| Style | Size / line height | Setting |
| --- | --- | --- |
| Display XL | 120 / 0.88 | Inter Tight 800, tracking −5.5% |
| Display L | 64 / 0.95 | Inter Tight 800, tracking −4.5% |
| Title | 30 / 1.05 | Inter Tight 700, tracking −3% |
| Body | 17 / 1.55 | Inter 400, up to 70 characters a line |
| Label | 14 / 1.3 | Inter 600, sentence case |
| Caption | 13 / 1.4 | Inter 400 in `--text-muted` |
| Hand note | 24 / 1.1 | Kalam 400, two to five words |

## Rules

- Headlines are big and few: one idea, set tight, with a full stop.
- Sentence case everywhere. No all-caps labels with wide tracking.
- **Sketch type:** a headline traced as hand-drawn outlines, with two rough offset lines kept around the solid letters. Use it once per piece, on one later heading such as the closing line "Let's build what's next." The hero headline stays solid.
- Kalam never sets a headline or body copy.

## Web setup

```html
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@700;800&family=Inter:wght@400;500;600&family=Kalam&display=swap" rel="stylesheet">
```


# Patterns

Six patterns, all built only from the arc and the node. Each one has a job, so none of them becomes wallpaper. Every pattern comes ink on ivory and ivory on ink, as SVG and 2400 px PNG.

| Pattern | What it is | Use it for |
| --- | --- | --- |
| Arc tiles | Quarter arcs on a square grid that join into endless paths, with a few nodes. Single tiles flip in motion. | Backgrounds, packaging, loaders |
| Supergraphic | The span blown up into bold bands, cropped by the edge | Covers, title slides, signage, event walls |
| Halftone arc | The arc rising out of a dot screen | Tech and data work, print textures, business cards |
| Contour | Fine arcs stacked like a contour map, one line slightly heavier | Quiet grounds behind photos, closing slides |
| Construction | The mark with its geometry showing, like a blueprint | Process pages, case studies, behind the scenes |
| Arcade | Arches in modular rows | Frames for photos and words, layout grids for social posts and decks |

## Rules

- One pattern per layout.
- Ink and ivory only; never two patterns on top of each other.
- Let the pattern run off at least one edge. Don't box it.
- Keep type off busy parts of a pattern: put it on the ground beside it.


# Doodles

The hand-drawn layer on top of a precise system. Doodles come from the same three points and one curve: the span becomes an arrow, an underline or a bracket, the three nodes become three dots, and the mark becomes a quick sketch. They point at the work and, now and then, underline one key line.

| Doodle | From | Use |
| --- | --- | --- |
| Arc arrow | The span | Point from a hand note to the work |
| Double underline | A flattened arc | Stress one key line, a few times per piece at most |
| Side bracket | A loose arc | Group a list or a quote, beside it, never over it |
| Three dots | The three nodes | A sign-off, a pause, a bullet |
| Spark | Rise lines off the Grow node | Something new or launched |
| Hatch | Loose shading | Mark an area on a photo or a plan |
| Squiggle | A wandering span | Link two ideas on social posts |
| Loose loop | A span that turns back on itself | Tie a note to a photo |
| Sketch mark | The symbol drawn in one go | The logo animation, informal sign-offs, merch |

## Use them like this

- One to three doodles in a layout, never more.
- Each one points at, connects or underlines something real.
- One pen weight everywhere, ink on ivory or ivory on ink.
- Hand notes in Kalam, two to five words, sentence case: "start here", "new in the Lab", "say hi, we reply fast".
- In motion, they draw on at hand speed after the type lands.

## Never like this

- Circling words.
- On, around or through the master mark.
- Coloured, filled, shadowed or repeated as wallpaper.
- Clip-art doodles: stars, hearts, light bulbs, smileys.
- On contracts, invoices or anything legal.


# Motion

Things connect, then rise. Motion follows the method: two points appear, a span joins them, something lifts. It is quick, eased and calm, never bouncy.

## The logo animation: sketch, then build

The symbol is first drawn by hand as the sketch mark, then the clean mark builds over it and the sketch fades to a faint trace. Sketch is Design; the clean mark is Build. See it live in the Components tab under Logo animation. In the kit folder `04-motion` there are two animated SVG files, one that plays once and one that loops, plus storyboard frames.

## Moves

| Move | What happens | Where |
| --- | --- | --- |
| Span | Two nodes land, the arc draws between them | Page transitions, loaders, linking steps |
| Rise | The Grow node lifts into place | Button hovers, launches, end cards |
| Echo | Arcs ripple out from the baseline, slowly | Hero backgrounds, reel intros |
| Sketch to build | Hand-drawn outline first, then the clean shape | The logo, and sketch type on one later heading |
| Draw on | Doodles draw themselves after the type lands | Reels, stories, slides |

## Timing

| Token | Value | Use |
| --- | --- | --- |
| `--dur-quick` | 200 ms | Hovers, presses |
| `--dur-base` | 450 ms | Interface changes |
| `--dur-slow` | 800 ms | Reveals |
| `--dur-draw` | 900 ms | Doodles and sketch strokes |
| `--ease` | cubic-bezier(.22, 1, .36, 1) | Everything: fast start, soft landing |
| `--ease-draw` | cubic-bezier(.6, .05, .3, 1) | Hand-drawn strokes |

All motion stops for people who turn on reduced motion, and the end state is shown instead.


# Photography

Real work, in cinema light. Photographs feel like stills from a film about the work: one strong light source, deep shadow, people mid-task, and room left in the frame for big type. Colour stays warm and natural. Ivory doodles drawn over a frame can point at what matters.

## Shoot

- Clients' real spaces: the kitchen pass, the studio floor, the fitting room, the gym floor.
- Hands, screens and materials, close and in focus.
- Bengaluru in low evening light: streets, signage, shopfronts.
- Negative space on one side for a headline.
- Real client work, with the client's permission, instead of stock.

## Avoid

- Stock handshakes, pointing at laptops, posed teams.
- Floating device mock-ups on gradients.
- Cool blue corporate tints and heavy filters.
- Busy frames that fight the type.

## Shot list for an ARC Labs shoot

1. The desk at dusk: one lamp, a laptop, a brand board half finished.
2. Hands on materials: a print proof, a menu, fabric swatches, a sketchbook.
3. A screen in use: a client site open, shot over a shoulder, low light.
4. A client space after dark: real signage, people inside, space above for type.
5. The team mid-task, unposed: a review, a shoot, a call.
6. Detail stills: the sketch mark on a tote, a business card on a table.


# Applications

The same three moves carry across every surface: oversized type, the cropped mark or one pattern, and one or two doodles. Each template is in the Assets tab as a picture and a PDF, and as an editable SVG with live text in the kit folder `05-templates`.

| Template | Size | Notes |
| --- | --- | --- |
| Social post, statement | 1080 × 1350 | Ink ground, headline with one underline |
| Social post, Lab | 1080 × 1350 | Ivory ground, hand note, sketch mark, headline |
| Story | 1080 × 1920 | Design. Build. Grow. over the supergraphic |
| Pitch deck starter | 1920 × 1080 | Four slides: title, statement, three columns, closing |
| Brochure, A4 | 210 × 297 mm | Cover and closing page for the 12-page brochure |
| Business card | 85 × 55 mm | Front: lockup and halftone arc. Back: details |
| Merch | print files | Tote with the sketch mark, tee chest and back, round sticker |

## Notes

- The brochure's QR code space is a placeholder for the code that links to arclabs.live.
- The business card back uses "Name Surname" and "Role" as placeholders.
- Template SVGs use live text, so the three fonts need to be installed to edit them.


# Files

The full kit lives in the project folder `design/arclabs/brand-kit/` and in `ARC-Labs-brand-kit-v2.zip`.

| Folder | What's inside |
| --- | --- |
| 01-logo | Symbol, horizontal and stacked lockups, signature and sketch mark, each ink and ivory, as SVG, PNG and PDF. App icons and favicons (SVG, PNG, ICO). |
| 02-patterns | Six patterns, ink on ivory and ivory on ink, SVG and 2400 px PNG |
| 03-doodles | Nine doodles, ink and ivory, SVG and PNG |
| 04-motion | Logo animation as animated SVG (once and loop), storyboard frames |
| 05-templates | Social posts, story, pitch deck starter, A4 brochure cover and closing, business card, merch print files |
| 06-tokens | arc-tokens.css, arc-tokens.json, palette sheet |
| 07-fonts | Inter Tight, Inter and Kalam font files (Open Font License) |

SVG logo files are outlined, so they need no fonts. PNG files have transparent backgrounds unless the design has a ground colour.
