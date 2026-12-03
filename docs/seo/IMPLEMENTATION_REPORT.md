# Implementation report

Commits: `ab994c5` (content cleanup), `2e704c5` (icons, generated robots/sitemap), `a7d1bf3` (keyword alignment), plus the audit-fix commit that contains this file.

## Technical
- `app/layout.tsx`: server-rendered JSON-LD (Physician + MedicalBusiness entity, WebSite), viewport theme colour, richer entity data limited to facts already on the site (credentials, training, services). No default canonical (a site-wide `/` canonical would have mis-canonicalised every page).
- `lib/seo.ts`, `components/JsonLd.tsx`: shared builders for BreadcrumbList, FAQPage, MedicalWebPage, typed page schemas. `<` is escaped so content cannot break out of the script tag.
- `app/robots.ts`, `app/sitemap.ts`: generated; blog posts included (noindex posts excluded); `Crawl-delay` removed; admin/api/preview disallowed.
- `app/opengraph-image.tsx`: 1200x630 share image. `app/manifest.ts`, `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png`, `public/icon-*.png`: new K favicon set.
- `app/*/[slug]/page.tsx` (services, conditions, symptoms, recovery): `generateStaticParams` + `dynamicParams=false` (prerendered, true 404s), shared schema, related-links block.
- `app/blogs/[slug]/page.tsx`: canonical default, Twitter card, article dates, BlogPosting + breadcrumb schema referencing the site entity, `notFound()`, description trimmed to 160 chars, related-care links.
- Dead links: services and conditions pages render plain text when the target page does not exist.
- `components/Contact.tsx`: optional `headingLevel`; contact page now has an H1.

## Content / AEO
- Titles and descriptions rewritten as natural sentences; treatment, symptom and condition titles name the treatment and place.
- Six new FAQs matching real patient questions (bone doctor vs orthopedic doctor incl. the Nepali term, knee, shoulder, back/spine, patients from other cities).
- Internal links: footer (Experience, Expertise, Contact), recovery <-> treatment cross-links, blog "Related care".

## AI discoverability
- `app/llms.txt`, `app/sitemap.md`, and `.md` versions of the 4 content sections generated from the same data as the HTML (`lib/markdown.ts`, rewrite in `next.config.mjs`).

## Not changed (by design)
Visual design, colours, fonts, existing functionality, admin, database, ads/analytics scripts.
