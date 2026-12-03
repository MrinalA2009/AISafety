# Changelog: credibility and community-impact update

## Accuracy and technical fixes
- **Counters**: impact numbers now render their real value in the server HTML (they started at 0 before). The count-up is cosmetic and has a fallback so a wrong number never stays on screen. `Reveal` content is visible with JavaScript off.
- **Central stats**: `src/data/impactStats.ts` is the only place numbers live. Workshops, slides (187 = 52+50+44+41), speakers and survey figures are derived from the data files. Every figure is labeled Documented or Self-reported with its date.
- **Workshop count**: 7 workshops, confirmed by you. The earlier "nine" figure was dropped.
- **Delivery format**: sessions are now labeled in person, remote, or "in-person classroom, instructor over Zoom". Bonne Anne PS School was previously labeled "In person".
- **Guest speakers**: split into 2 guest speakers and 1 co-host (previously counted per workshop).
- **Claims removed or corrected**: "400+ audience" at NeurIPS (unsourced); "NeurIPS Spotlight" stat card; "four years teaching" (unsourced); the 31% deception figure is now always scoped to WOLF's Werewolf games.
- **NeurIPS wording**: now "spotlight at the NeurIPS 2025 Workshop on Multi-Turn Interactions in LLMs (MTI-LLM)", verified against the arXiv listing and the NeurIPS workshop page, and linked.
- **Routing and SEO**: `prerender.mjs` now derives routes from the data (blog posts were missing), writes an absolute-URL `sitemap.xml` and `robots.txt`. The old server-only sitemap route was removed. `404.html` retitled. Every page has title, description, canonical, Open Graph and Twitter tags (`src/lib/seo.ts`), plus favicon, `og.png`, and Organization JSON-LD.
- **Accessibility**: skip link, focus rings, `aria-expanded` on the menu, mobile menu no longer clipped, print styles.
- `scripts/verify-site.mjs` checks links, metadata, counters and the sitemap across all 31 prerendered pages.

## New pages
- `/impact` Community Impact: one-minute summary, stats with methodology, Dublin, India, timeline, photos, survey method and caveats, speakers, research, resources, partnership.
- `/host` Host a workshop (offerings, formats, mailto request form).
- `/clear` CLEAR guide: unchanged definitions, three interactive examples, why verification matters, tips for schools, libraries and families, printable one-page guide and PDF.
- `/press` Press kit and `/press/one-pager` (printable), with PDFs in `public/downloads/`.

## Updated pages
- Home: impact stats moved up, Dublin Library next to Bonne Anne, survey card (4.4/5, 100%, n=21, self-reported caveat), 187-slide card, links to Impact and Host.
- Workshop pages: date, location, delivery, audience, roles, objectives, activities, photos, verification, plus the Bonne Anne case study. The "Photo coming soon" placeholder is gone.
- Dublin Library: two real photos added, plus the Alameda County listing under verification.
- Research, About, Workshops archive, Contact, nav and footer updated.

## Checks
- Build, prerender, `tsc` and `verify-site.mjs` pass. `eslint` reports only pre-existing Prettier formatting errors (1258 before, same files); I did not reformat the repo.
- Not tested: a real phone, and an interactive browser session (the Chrome extension was not connected). Layouts were checked by headless screenshots at 500 and 1000 px wide.
