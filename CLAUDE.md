# ontario-iptv.shop: new project

- Status: **new project**, built by the domain pipeline (see ../../CLAUDE.md).
- Brand (domain without extension): **ontario-iptv**. Write it as a readable brand name (for example "exampleiptv" becomes "Example IPTV") and use exactly that spelling everywhere, and as the <Brand> argument of qa-check.
- Domain: **ontario-iptv.shop**. Canonical URL: **https://www.ontario-iptv.shop** (always www, playbook §13).
- WhatsApp number: **+212753936672** (wa.me link: https://wa.me/212753936672). Never show the number as visible text (QA rule); use it only in WhatsApp links.
- Number given on 2026-12-22 from numbers.md.
- Movie & series posters section: **YES, as a small horizontal auto-scrolling strip** (about 75% of sites have it, so they don't all look alike).
- Images: mix freely from the whole pool (C:\pr\aagent atoumiotn\images and all its subfolders, C:\pr\aagent atoumiotn\design-library, the public/ image folders of the projects in C:\pr\aagent atoumiotn\bases and C:\pr\aagent atoumiotn\finished-sites), a mix no other site has; be creative in the design.
- Channel/player screenshots: a horizontal scrolling strip with smaller images (never a big grid), lightbox on click.
- Training file: C:\pr\aagent atoumiotn\IPTV-SITE-PLAYBOOK.md
- Pipeline folder (<PIPELINE_DIR>): C:\pr\aagent atoumiotn

## Batch of 7 (owner, 2026-12-22): assignment by the main session
- **Focus keyword (home):** ontario iptv
- **Brand keyword:** ontario iptv
- Brand variants: OntarioIPTV, ontario-iptv.shop
- **Secondary keywords / brand variants:** research the variants (iptv ontario, iptv toronto, iptv ottawa, best iptv ontario...). Map every variant in keyword-map.md. Variants never in titles, H1s or metas; they go in H2s, body, one FAQ, alt text and schema alternateName, naturally.
- **Country / language / currency:** Canada, province of Ontario (given by the owner). English (en-CA), Canadian spelling, prices in CAD. Local angle: Toronto, Ottawa, Hamilton, the Ontario teams and Canadian channels (verified facts only).
- **Owner note:** Owner note: "rank in Canada".
- **Site type:** seller. **Page minimum:** 30 indexable pages (rule 12). Blog: exactly 3 articles.
- **Prices:** CAD: research the Canadian IPTV market (top sellers, CAD prices, 3/6/12 months, 1/2/3 screens), set competitive but not the cheapest prices, log sources and reasoning in price-research.md.
- **Search Console owner:** fiskaousama@gmail.com
- **Hero (rule 7, DESIGN-ARCHETYPES row 13):** type **C strong 3D effect (CSS 3D or React Three Fiber)**; layout: text + 2 buttons LEFT, on the right a tilted 3D wall of channel / sport tiles from the library in perspective; effect: gentle rotation on pointer move and scroll, loaded after interactive (dynamic import, idle or visibility); a flat WebP composite of the same wall is the static fallback and the LCP element; off under reduced motion and on weak devices. Media from the owner's library first (images\, C:\pr\websits copies), Pexels/Unsplash only if nothing fits; never a hero already in hero-used.md.
- **Theme (reserved in design-used.md):** DARK page: lake navy #0A1B26 (alt #10263A), main aqua #2EC4D6 (dark text on aqua buttons), white text. Fonts: Lexend (headings) + Mulish (body).
- **Marketing DNA:** draft it yourself after the competitor research (MARKETING-DNA.md), check the registry so no other site (this batch included: surfi-ptv.ca, primo-iptv.us, ontario-iptv.shop, bossiptv4k.us, voisiptv.vip, fluxiptv.vip, digiwaveiptv.net) shares audience + promise + voice, write it here and append the registry row. Own title pattern (MARKETING-DNA §6), unlike every other site.
- **Images:** never use files whose names carry another brand (e.g. "Primo IPTV ...", "Dream4k", "Trendyscreen", "Genova", "Flash4k"): their source is another seller. One site per image (images-used.md + dHash).

## Same market as surfi-ptv.ca (owner, 2026-12-22): hard rules
- **Keywords:** Ontario-local only. surfi-ptv.ca owns the national Canada keywords (iptv canada, nhl iptv canada, iptv vs cable canada, iptv free trial canada, iptv subscription canada, iptv channels canada...) and the generic IPTV topics (setup guide, faq, device install guides, xtream codes vs m3u, buffering fix, internet speed requirements, data usage). Use the focus keywords of keyword-map.md in this folder (drafted by the main session and shown to the owner); refine secondaries and angles only. Before the gate, re-run the overlap check: no focus keyword (and no secondary) may equal one of site-brands\surfi-ptv-ca\keyword-map.md (or finished-sites\surfi-ptv-ca once moved).
- **No generic device-install guides** (surfi owns them): device help lives in /setup/ (one hub with sections per device) and /devices/, always with the Ontario angle (Rogers/Bell modems, condo and residence networks, rural links).
- **Never link to surfi-ptv.ca** and never mention it; no shared text, images, class names or structure with it (fingerprint-check compares them).
- **Different from surfi-ptv.ca in everything:** design (yours: dark lake navy + aqua, 3D tile wall; surfi: light ocean blue, animated photo), voice (surfi: warm, planner-led cord-cutter coach for hockey households under a data cap; yours: a local Ontario neighbour who knows the city, the team and the provider in your street, short and direct), page structure (city pages + team pages + provider pages lead the site; surfi leads with national guides), title pattern (surfi: home "Brand, hook", inner "Keyword: hook"; yours: inner "Keyword – local detail (City/ON)" with an en dash and the place in parentheses at the end, brand only on home; never "K: hook" or "K, hook"), and **price display** (surfi leads with the per-month price "from C$6.25/month"; yours: the full plan total is the big number, with the cost per week as the small line; own CAD prices from your own Ontario market research in price-research.md, not surfi's C$39/55/75).
- **Facts:** Ontario facts (team broadcasters, Rogers/Bell product names and speeds, CRTC data, city details) only from dated sources in research-notes\ontario-iptv-shop.md.

## City pages (owner, 2026-12-22): keyword map approved, doorway rule
City pages: /iptv-toronto/, /iptv-ottawa/, /iptv-mississauga/, /iptv-hamilton/, /iptv-brampton/, /iptv-london-ontario/, /iptv-kitchener-waterloo/, /iptv-windsor-ontario/, /iptv-northern-ontario/
- Each city page carries real local content no other page has: that city's channels (Windsor: Detroit stations; Brampton: South Asian channels; Ottawa: French channels...), its main internet providers and typical speeds, its neighbourhoods and building types (condos, suburbs, rural), its team or local events. All facts dated in research-notes\ontario-iptv-shop.md.
- At least ~70% of each city page's text is unique to it. No shared template paragraphs with only the city name swapped. Shared site blocks (plan cards, CTA band) are fine but keep them short.
- Gate: node "C:\pr\aagent atoumiotn\scripts\city-pages-check.mjs" ontario-iptv-shop must print "City pages OK" (fails over 30% shared text or under 250 own words per city page).
- If a city does not have enough real local material, merge it into a nearby page (e.g. Kitchener into London, or a "Southwestern Ontario" page) instead of keeping a thin page; update the "City pages:" line above, keyword-map.md, and the page count (still 30+), and say so in RESEARCH-SUMMARY.md.

## Builder notes (2026-12-24)
- Visible brand, logo, qa-check brand: **Ontario IPTV Shop** (the domain written out). "ontario iptv" stays the home brand keyword. Why: "Ontario IPTV" alone would make the brand checks treat every "Ontario" in a local title as the brand.
- Stack: Next 16.5.3, React 19.3.1, JavaScript, App Router, static export. Run: npm run build; node scripts/serve.mjs 3103. Images: node scripts/pictures.mjs (sources in assets/source).
- Content lives in src/data (core, cities, guides, posts); prices in src/config/plans.js; number and name in src/config/site.js. Change a page's `updated` date only when its content changes.
- Slugs changed from the draft keyword map so each contains its focus keyword (SEO-SPEC §3.4): /iptv-windsor-ontario/, /leafs-game-on-iptv/, /senators-game-on-iptv/, /blog/ontario-sports-on-tv-this-season/.
- Creative techniques: CSS 3D tile wall (loads after idle, desktop only, off under reduced motion, weak devices and data saver; flat WebP is the LCP) and the Street check client component. The genre strip is a CSS marquee (pauses on hover, still under reduced motion).
- No player screenshot strip: C:\pr\aagent atoumiotn\images\tv held no captures. Owner needs new player screenshots.

## Marketing DNA
- Audience: Ontario households who want their own city's stations, teams and provider advice.
- Promise: a shop that asks where you live first (stations, team, Wi-Fi), then a trial. Enemy: city-swapped generic pages.
- Levers: local relevance, free trial, clear totals. Voice: neighbour at the counter; short, direct, names places.
- Offer: total in CAD large, cost per week small. Signature: Street check. CTA: "Ask for a free trial", "Get started".
- Title pattern: "Keyword – local detail (City, ON)"; brand only on the home title.
- Photo swap (main session, 2026-12-24): Pexels 4307912, 4545955, 4474009 and 5207535 were within 50 of IDs used elsewhere; replaced by 6964105, 11378024, 8790328, 28348054, plus 16686238 (Mississauga towers). Check any new Pexels ID against every image log (not within about 50).

## Deploy (2026-12-25)
Deployed by file upload: `node scripts/vercel-deploy.mjs ontario-iptv-shop --files` (the Vercel GitHub link is missing). For updates: rebuild, run the gates, commit and push here, then `node scripts/vercel-deploy.mjs ontario-iptv-shop --files --redeploy`. A git push alone does not deploy.
