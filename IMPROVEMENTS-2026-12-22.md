# Wendy's site improvements — 22 Dec 2026 (local, not yet deployed)

Usman authorised: "work on weaknesses to improve them properly, today I need
the site properly improved!" All work below is done locally in
`~/workspace/wendys-menu` and verified with a local build + crawl of
`dist/`. **Nothing is live yet** — the parent deploys via ZIP + GitHub
Codespace push to `main` and verifies live. No menu.json value was changed.

## Page counts

- Before: 23 pages, sitemap 23 URLs.
- After: **102 built pages** = 23 existing + **78 product pages**
  (`/item/<slug>/`) + custom 404. Sitemap: **101 URLs** (404 excluded),
  every URL with `<lastmod>2026-12-21</lastmod>` from the data date.

## What a visitor will see (visible changes)

1. **Honest headline count everywhere:** "78 products, 158 size/flavour
   variants" (homepage lede + stat tile, flagship, About, footer,
   ~17 related-link labels). Sizes/flavours are grouped under one product;
   no price or calorie value changed.
2. **78 new product pages**, one per product (e.g. `/item/daves-single/`,
   `/item/classic-chocolate-frosty/`, `/item/coca-cola/`). Each shows the
   price range or single price, calorie range, a table of every variant
   (price / calories / allergens, or "Not verified yet" per variant —
   allergens never borrowed across variants), the Columbus price-basis
   label with the data date, official source links, 3 FAQs, and related
   products in the same category (rotated per page, not always the first
   items). Item card titles and flagship/nutrition table names now link
   to these pages.
3. **Flagship Prices 2026 page refreshed and ready to go live** in this
   deploy: counts from config, Frosty Large $3.69 / 490 Cal, allergen
   count 13, basis/methodology dates to 21 Dec 2026 with checking history,
   stale "breakfast prices are Not verified yet" note removed, group
   totals computed in code (meal for 2 $23.74, meal for 4 $47.48,
   family $32.12 — recomputed from current data, unchanged).
4. **Dates agree everywhere.** About/Contact/Terms/Calculator/Nutrition/
   Calories/category pages no longer say "22 Nov 2026" as the current
   date while the footer says 21 Dec. Current dates come from one config
   file (`src/utils/siteConfig.js`) derived from menu.json; true history
   stays labelled as history (first checked 22 Nov, Kids 27 Nov,
   breakfast verified 30 Nov, hours checked 22 Nov, policy last-updated
   22 Nov).
5. **Allergen counts fixed:** Allergens page said "Only 4 items / other
   151 / 6 verified examples" while the data has 13 verified variants.
   Now counted from the data everywhere, including the stale
   "none verified" line in the Nutrition table component and the
   homepage FAQ.
6. **"Today" wording removed:** "breakfast ends at 11:00 AM today
   (Sunday, 22 Nov 2026)" → "on Sunday, 22 Nov 2026 the location page
   said breakfast ends at 11:00 AM" (faqData ×3, HoursBoard, breakfast
   page). Hour values unchanged; menu.json untouched — the rendering no
   longer prints the data file's "today" note strings verbatim.
7. **Custom 404 page** with links home / full menu / categories and the
   independent-site disclaimer (noindex, not in sitemap).
8. Footer now links all 7 category pages (Burgers/Chicken/Sides/
   Desserts/Drinks/Kids were missing).

## What a visitor will not see (invisible / technical changes)

1. **One address format:** trailing slash everywhere.
   `astro.config.mjs` `trailingSlash: 'always'`; every internal link
   updated; canonical/og:url/sitemap already slash and verified.
   New `vercel.json`: permanent (301) redirects `/<page>` → `/<page>/`
   and `/item/<slug>` → `/item/<slug>/` (patterns match letters/numbers/
   hyphens only, so files with extensions, `/images/*`, `/fonts/*`,
   sitemap, robots and the Google verification file are never
   redirected; no loop possible since destinations end with a slash).
2. **Security headers** in `vercel.json`: X-Content-Type-Options
   nosniff, Referrer-Policy, Permissions-Policy, X-Frame-Options
   SAMEORIGIN. No CSP (would risk breaking inline scripts/analytics).
   Long cache (1 year, immutable) for `/images/*` and `/fonts/*`.
3. **Per-category social preview images:** 7 generated 1200×630 JPGs in
   `public/images/og/` (burgers, chicken, breakfast, sides, desserts,
   drinks, kids; 46–56 KB each; text + deep teal #0F766E/cream/charcoal
   only, no Wendy's logo/photos/mascot). BaseLayout gained an optional
   `ogImage` prop; category, breakfast, kids and product pages pass
   their category image; everything else falls back to the existing
   `og-image.jpg`.
4. **Meta descriptions trimmed** under 160 chars: how-we-source-prices
   (210 → ~140) and breakfast (184 → ~150), with real numbers/dates from
   config. All 102 pages verified: titles unique and ≤52 chars,
   descriptions unique and 110–158 chars.
5. **Sitemap lastmod** from `meta.data_date` via the sitemap
   `serialize` option.
6. **Structured data:** existing JSON-LD inventoried — homepage
   Organization + WebSite + FAQPage + ItemList; category pages
   BreadcrumbList + ItemList; Allergens BreadcrumbList + FAQPage;
   flagship BreadcrumbList + FAQPage + Article (dateModified now =
   data date) + ItemList; trust pages BreadcrumbList. Product pages add
   BreadcrumbList + FAQPage. ItemList entries now link to product pages
   (one entry per product shown). No Product/Offer schema, no ratings.
   Allergens visible FAQ now renders from the same array as its schema
   (they previously differed slightly). Crawl verified every FAQPage
   question/answer matches the visible text exactly, and all JSON-LD
   parses.

## Before/after changed strings (grouped)

- Counts: "all 158 items" → "78 products, 158 size/flavour variants"
  (index lede/description/stat, flagship description/article/board-sub/
  full-menu heading, About, footer, 17 related-link labels, calculator
  related label). Category headers: "61 items" → "N products, 61
  size/flavour variants".
- Current dates: "checked 22 Nov 2026" (About, Contact, Terms,
  Calculator, Nutrition, Calories, Burgers/Chicken/Desserts/Drinks/Sides
  meta descriptions) → config date "21 Dec 2026", with "first checked
  22 Nov 2026 … most recently on 21 Dec 2026" where history matters.
  Hard-coded "21 Dec 2026" (Footer, CategoryPage, Deals, DealsBoard,
  BaseLayout default description, homepage) → same value from config.
- Allergens: "Only 4 items / other 151 / 6 verified examples" →
  "Only 13 of 158 variants … other 145" from data (Allergens page,
  Nutrition GlanceTable, homepage FAQ, flagship methodology).
- Stale figures corrected from data (values in menu.json were already
  right; page text was old): Frosty Large $3.49/510 → $3.69/490
  (flagship FAQ, homepage FAQ — now looked up from data); Baconator
  Combo $11.99 → $10.69 (flagship FAQ + pay-less, from deals data);
  Everyday Value "$1.59–$3.49, Jr. Hamburger $1.59" → "$1.99–$3.49,
  8 items" from deals data; flagship "10 calories are unverified" →
  removed (all variants have a calorie figure or range; 10 prices
  still unverified, counted from data).
- FAQ answers in `faqData.js` (Baconator, Dave's Single, Frosty,
  Nuggets, Fries, Freestyle) now look prices/calories up from the data
  instead of typed numbers, so weekly changes update them automatically.
- Kids page: "checked 27 Nov 2026" as current label → "first checked
  27 Nov 2026, re-checked weekly, latest 21 Dec 2026" (config dates).

## Local verification (all passed)

- `npm run build` passes: **102 pages built**.
- Crawl of `dist/` (102 HTML pages, Google verification file excluded):
  **0 broken internal links** (pages and assets), **0 issues**:
  one H1 per page, canonical + og:url trailing-slash everywhere, no
  no-slash internal links, all JSON-LD parses, every FAQPage matches
  visible text, titles unique ≤52 chars, descriptions unique 110–158
  chars, no orphan pages except 404 (by design).
- Sitemap 101 URLs, 101 lastmod entries, 404 absent. Robots.txt correct.
- No "today (Sunday" / "11:00 AM today" wording in any built page.
- Counts consistent across homepage, About, Allergens, flagship, footer.
- Sampled product pages reconcile exactly with menu.json: Classic
  Chocolate Frosty Large $3.69/490, Dave's Single $5.59/560, Kids'
  Hamburger $4.19/530, Strawberry Frosty Swirl variants, Coca-Cola
  price "Not verified yet", Chicken Nuggets 4 pc $2.19/170 and
  10 pc $4.99/430.
- Heaviest HTML pages after changes: flagship 209 KB (was 183 KB —
  product links added), calculator 132 KB, nutrition 77 KB,
  desserts 73 KB, drinks 65 KB. Product pages are small (~15–25 KB).

## Flags — looked at, NOT changed

1. **Thursday "Closed" hours** (menu.json hours, checked 22 Nov 2026):
   unchanged, as instructed. Usman should re-check
   locations.wendys.com himself; the hours page already shows the
   checked date.
2. **`meta.breakfast_checked` is 2026-12-14** in menu.json, while page
   text says breakfast was re-verified 21 Dec 2026 (weekly check
   report). Data file left untouched; next weekly check should update
   that field. Config exposes it as BREAKFAST_CHECKED_SHORT.
3. **Item card source dates:** 140 of 158 variants have no per-item
   `price_checked` in menu.json, so cards fall back to "22 Nov 2026"
   (the original check). That is honest history for those items, but a
   future weekly check could stamp per-item dates. Left as-is.
4. **Seasoned Potatoes Medium** ($2.59/510) appears only in FAQ text,
   not as a menu item — product page shows the Small variant only, as
   in the data. Cinnabon Pull-Apart and its 6-Pack group as one product
   with 2 variants, per the " — " rule.
5. No domain, AdSense, contact email or spending touched. Contact page
   still honestly says no contact email yet.

## Files changed / added

Added:
- `src/utils/siteConfig.js` (one source of truth for dates/counts,
  product grouping, category OG map)
- `src/pages/item/[slug].astro` (78 product pages)
- `src/pages/404.astro`
- `public/images/og/{burgers,chicken,breakfast,sides,desserts,drinks,kids}.jpg`
- `vercel.json` (301 redirects, security headers, image/font cache)
- `IMPROVEMENTS-2026-12-22.md` (this report)

Changed:
- `astro.config.mjs` (trailingSlash always, sitemap lastmod)
- `src/layouts/BaseLayout.astro` (ogImage prop, noindex prop, config
  description, slash-normalised canonical/og:url, ItemList product URLs)
- `src/components/`: Footer, Header (hrefs), ItemCard (product links),
  CategoryPage, DealsBoard, HoursBoard, GlanceTable, Sources
- `src/utils/faqData.js` (today wording, computed figures, counts)
- `src/pages/`: index, about, contact, terms, how-we-source-prices,
  wendys-allergens, wendys-breakfast-menu, wendys-burgers-menu,
  wendys-chicken-menu, wendys-desserts-menu, wendys-drinks-menu,
  wendys-sides-menu, wendys-kids-menu, wendys-deals, wendys-calories,
  wendys-nutrition, wendys-price-calculator, wendys-menu-prices
  (flagship refresh), plus href-slash-only updates in cookies-policy,
  editorial-team, privacy-policy, wendys-hours, wendys-vs-mcdonalds
- `TODO-verify.md` (new state noted at top, history kept)

Not changed: `src/data/menu.json` (no value touched), design/CSS
(`src/styles/global.css` untouched; new pages reuse existing
board/table/faq/related styles), no files deleted.
