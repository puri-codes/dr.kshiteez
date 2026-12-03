# Website audit report

Site: https://kshiteezpuri.com.np (Next.js 15 App Router, Tailwind build, Neon Postgres for blogs).
Method: static code review plus a crawl of all 36 sitemap URLs on a local production build (`next build` + `next start`). Lab/local only, no field data.

## Page inventory (36 public URLs)
| Type | URLs | Count |
|---|---|---|
| Home | `/` | 1 |
| Core | `/about`, `/experience`, `/expertise`, `/contact`, `/faq`, `/blogs` | 6 |
| Services | `/services` + 8 detail pages | 9 |
| Conditions | `/conditions` + 5 | 6 |
| Symptoms | `/symptoms` + 6 | 7 |
| Recovery | `/recovery` + 4 | 5 |
| Blog posts | 2 published (from database) | 2 |

Per-page title, description, H1, canonical, robots and schema types for all 36 pages are in the crawl output the audit script produced; every page has one canonical equal to its own URL, none is noindex, and none lacks a title or description.

## Findings
| ID | Sev | Problem | Evidence | Status |
|---|---|---|---|---|
| F1 | P0 | Six internal links led to 404 (`/symptoms/stiff-knee`, `clicking-knee`, `limping`, `bone-pain`, `joint-pain`, `/conditions/sciatica`) | Crawl: 12 link occurrences across service/condition pages | Fixed: shown as plain text until a page exists |
| F2 | P0 | Doorway/SEO-bait pages and 8 dead Patient Guides links | Earlier sessions | Fixed (301 redirects) |
| F3 | P1 | JSON-LD injected client-side with `next/Script`; four pages declared competing Physician/MedicalBusiness entities | Code review | Fixed: one server-rendered entity, pages reference it |
| F4 | P1 | Share image 800x400 logo; pages with own `openGraph` had no image | Raw HTML | Fixed: 1200x630 generated image on all pages |
| F5 | P1 | `Crawl-delay: 10`, static sitemap with garbled characters and no blog posts | Files | Fixed: generated robots/sitemap |
| F6 | P1 | Unknown slugs returned 200 (loader streams before the check) | `/services/nope` = 200 | Fixed for 4 content sections (true 404). Blog slugs: open, see REMAINING_ACTIONS |
| F7 | P1 | `/contact` had no H1 | Crawl | Fixed |
| F8 | P1 | `/` and `/about` shared the H1 "Dr. Kshiteez Puri" | Crawl | Fixed: About H1 = "About Dr. Kshiteez Puri" |
| F9 | P2 | Over-long descriptions (home 203, about 202, knee replacement 178, arthroscopy recovery 182) and titles (66-68) | Crawl | Fixed |
| F10 | P2 | Blog meta descriptions up to 525 chars; blog titles 98 and 111 chars | Crawl | Descriptions trimmed in code; titles are database content, open |
| F11 | P2 | Recovery pages had no related links; blogs linked nowhere | Code review | Fixed |
| F12 | P2 | Favicon was a 1080px logo unreadable at tab size | Visual | Fixed |
| F13 | P2 | No `llms.txt`/Markdown versions | Absent | Added (optional, see SEO status) |
| F14 | P2 | No lint script, no automated tests | `package.json` | Open |
| F15 | P3 | Contact form opens the visitor's mail app (no backend) | Code | Open, business decision |
| F16 | P3 | Hours (Mo-Fr 09:00-17:00) and coordinates in schema predate this work and are unverified | Code | Open, needs owner confirmation |
