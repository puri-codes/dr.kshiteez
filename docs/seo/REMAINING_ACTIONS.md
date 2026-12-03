# Remaining actions

## Needs the owner
- Confirm opening hours (schema says Mo-Fr 09:00-17:00) and the map coordinates/address; they are shown in search results.
- Decide whether the contact form should send to a backend or keep opening the visitor's mail app.
- Edit the two published blog posts' SEO titles/descriptions in /admin (titles are 98 and 111 chars; Google truncates around 60).
- Approve before any policy change: robots.txt currently allows all crawlers, including AI training crawlers.
- Provide real patient reviews (with consent) or case summaries if you want trust content; none was invented.

## External accounts
- Google Business Profile: claim/complete (address, phone, hours, services, photos, reviews). This drives "near me" and "open now" searches far more than page copy.
- Google Search Console and Bing Webmaster Tools: verify, submit `https://kshiteezpuri.com.np/sitemap.xml`, watch Coverage and Queries.
- Link building and mentions (medical directories, Nepal Medical Council listing, hospital pages, local press): needs real outreach.

## Needs tooling or data not available here
- Lighthouse / PageSpeed and real-user Core Web Vitals (CrUX, Search Console).
- Rich Results Test and Schema.org validator on the live URLs.
- Browser console/network review on the deployed site.
- A lint config and a minimal test suite (none exist).

## Known limitation
- Unknown blog slugs still return HTTP 200 with a noindex tag, because the root loading UI starts the response before the post lookup. Fix requires restructuring the loader (route group) or checking slugs earlier.

## Content opportunities (only with real clinical input)
- A dedicated spine page (spine queries are in your Search Console list; they currently sit under back pain).
- Pages for symptoms already linked as plain text: stiff knee, clicking knee, joint pain, bone pain, limping; condition: sciatica.

## Ongoing
- Review Search Console queries monthly and adjust titles for pages with high impressions and low clicks.
- Re-run the crawl after any content change.
