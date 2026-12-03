# SEO status report

Verified on a local production build on 2026-12-04 unless marked otherwise.

| Area | Status | How verified |
|---|---|---|
| Build | Passes | `next build` |
| TypeScript | Passes | `tsc --noEmit` |
| Lint | **Not run**: no lint script in the project | - |
| Unit/integration tests | **None exist** | - |
| Titles/descriptions | 36/36 present and unique; remaining exceptions: 2 blog titles (98, 111 chars) from the database | Crawl |
| Canonicals | 36/36 self-referencing | Crawl |
| Indexability | 0 noindex pages; unknown content slugs return 404 | Crawl, curl |
| H1 | 36/36 exactly one, all unique | Crawl |
| Internal links | 0 broken (was 6), 0 orphan pages | Crawl of every linked path |
| Images | 0 `<img>` without alt on crawled pages | Crawl |
| Structured data | 164 JSON-LD blocks, all valid JSON, one entity referenced across pages | Parse check. **Not run through Google Rich Results Test / Schema validator** (needs network tool) |
| Social metadata | OG + Twitter image 1200x630 on all pages | Raw HTML |
| robots.txt / sitemap.xml | Served, 36 URLs, no Crawl-delay | curl |
| AEO | Question-style FAQs with direct answers on FAQ and content pages | Review. No snippet is guaranteed |
| GEO / AI search | Consistent entity data, plain HTML content, `llms.txt` + Markdown pages. robots.txt allows all crawlers (search and training alike); no policy change was made | Review. `llms.txt` is not a ranking or citation factor |
| Performance | Shared JS 103 kB; images recompressed earlier (28 MB -> ~0.4 MB); async third-party scripts; ISR/prerender. **Lighthouse and Core Web Vitals not measured** (tool not available here); no field data | Build output only |
| Accessibility | Skip link, focus-visible, reduced-motion, 44px targets, nav aria. **No automated a11y scan run** | Code review |
| Browser console / network errors | **Not checked** | - |

No ranking, indexing, traffic or AI-citation outcome is claimed.
