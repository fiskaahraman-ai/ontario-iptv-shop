# Checks passed: ontario-iptv.shop

Brand string used: Ontario IPTV Shop

Date: 2026-12-24. Stack: Next.js 16.5.3, React 19.3.1, JavaScript, App Router, static export.
36 indexable pages (40 with 4 noindex legal pages).

- npm run build: success
- qa-check (Chrome, --title-brand-optional): "All checks passed — safe to upload." (36 pages, 40 internal links)
- design-check (Chrome): "No design errors." (1 warning: no mobile menu toggle; the header links wrap)
- seo-review: "no flags"
- sitemap-check: "Sitemap OK" (36 URLs)
- schema-check: "Schema OK (40 pages)"
- image-check: "Images OK (53 files, 40 pages)", 0% drawn
- fingerprint-check: "Fingerprint OK"
- city-pages-check: "City pages OK" (9 pages, 0-2% shared, 273-396 own words)

Lighthouse mobile, local build (builder's own run; the main session takes the official scores):
| Page | Performance | SEO | Accessibility | LCP | CLS | TBT |
|---|---|---|---|---|---|---|
| / | 100 | 100 | 100 | 1.1 s | 0 | 20 ms |
| /pricing/ | 100 | 100 | 100 | 1.6 s | 0 | 40 ms |
| /rogers-internet-iptv/ | 100 | 100 | 100 | 1.5 s | 0 | 40 ms |
| /blog/toronto-condo-wifi-iptv/ | 100 | 100 | 100 | 1.1 s | 0 | 40 ms |

One earlier run of the guide and blog pages scored 75 (TBT about 1.4 s) while other work was running on the machine; a rerun gave 100. Re-measure with nothing else running.

Main-session review 2026-12-25: the per-week price table on /pricing/ became a list (owner's no-table rule); IndexNow key added; rebuilt; qa-check (Chrome, --title-brand-optional) "All checks passed", design-check, seo-review (no flags), sitemap, schema, images, fingerprint and city-pages checks all re-run and passing.
Lighthouse mobile after the final build (Chrome, no builder running; machine load varied, a control run of the live boss site gave 89-92 in the same minutes): / 88-98 (best 98, LCP 1.1 s, CLS 0), /pricing/ 97 (LCP 1.6 s), /setup/ 95, /iptv-toronto/ 88-96 (best 96, LCP 2.2 s), /blog/toronto-condo-wifi-iptv/ 98; SEO 100 and accessibility 100 on every page.
