# Wendy's site — Improvement batch 2, 22 Dec 2026 (Image SEO, AEO, GEO, CTR)

Built locally and verified. **Not live yet** — parent deploys (text via GitHub
connector, binary images via web upload) and live-verifies.
No menu.json value changed. No design change. No files deleted.

## 1. Image SEO
- Audit result: every `<img>` already had width/height (1920×1280, correct
  3:2 ratio, so no layout shift), `loading="lazy"` + `decoding="async"`
  everywhere except the homepage hero, which is eager with
  `fetchpriority="high"` (correct for the LCP image).
- Alt text was name-only ("Dave's Single"). Now descriptive and honest:
  "Dave's Single — illustrative image" on ItemCard, CategoryPage,
  DealsBoard, product pages, homepage category cards and deals teaser.
  Hero alt: "Illustrative image of a cheeseburger, fries and a chocolate
  Frosty". Images are never claimed to be official Wendy's photos.
- Filenames were already descriptive (daves-single.webp, baconator.webp…);
  no renames needed, so no reference breakage.
- OG/Twitter tags completed in BaseLayout: added og:site_name, og:locale,
  og:image:width/height (1200×630), og:image:alt, twitter:image:alt.
  Category/product pages already pass their category OG image.
- Image sitemap: NOT added — @astrojs/sitemap has no image:image extension
  support in its serialize API, and hand-rolling a second sitemap risks
  conflicting with the generated one. Alt text + descriptive filenames +
  llms.txt cover image discovery for now. Flagged for a future custom
  sitemap endpoint if wanted.

## 2. AEO (direct answers)
Added "Quick answer:" blocks near the top, verified numbers first, from
existing data only:
- Homepage: Dave's Single $5.59 (560 Cal), Baconator $7.89 (890 Cal),
  one Columbus restaurant, checked date, prices vary.
- Every category page (via CategoryPage): price range, product/variant
  counts, checked date — all computed from data.
- Allergens: the 9 allergens named + cross-contact warning.
- Nutrition: Baconator 890 Cal, Dave's Single 560 Cal + table scope.
- Deals: Everyday Value from $1.99, Biggie Bags $6.00, Bundle $8.00.
- Kids: $4.19–$5.99, cheapest Kids' Hamburger $4.19 (530 Cal default meal).
- Breakfast: ends 10:30 AM latest, prices $1.69–$4.59.
- Flagship and Hours already led with direct answers; left as they were.
- Product-page FAQs already answer-first with verified numbers; kept.

## 3. GEO (AI answer engines)
- New `src/pages/llms.txt.ts` → `/llms.txt`, generated from menu.json via
  siteConfig so date/counts/prices never go stale. States: independent fan
  site, not affiliated, no orders; how to cite (price + restaurant + date,
  with example); key verified facts; key page URLs; product page pattern.
- robots.txt: was `User-agent: * / Allow: /` (nothing blocked). Now also
  explicitly allows GPTBot, ClaudeBot, PerplexityBot, Google-Extended.
- Entity clarity: WebSite schema gained inLanguage + honest description;
  Organization schema already states independence. No sameAs added — no
  real social profiles exist, none invented.
- Key facts are plain HTML text everywhere (tables, quick answers), not
  image/JS-only. Calculator is the only JS-dependent tool, by nature.

## 4. CTR (titles/descriptions) — before → after
- Home title: "Wendy's Menu with Prices 2026 (USA)" →
  "Wendy's Menu Prices 2026: Full Menu & Calories (USA)"
- Home description: count-led → price-led: "Dave's Single $5.59,
  Baconator $7.89 — 78 products, 158 size/flavour variants, checked
  21 Dec 2026 in Columbus" (prices looked up from data in code).
- Allergens title: "Wendy's Allergens 2026 | The 9 Major Allergens" →
  "Wendy's Allergens 2026: 9 Major Allergens & Guide"
- Allergens description: generic → names all 9 allergens + "13 variants
  verified item by item; cross contact is possible" (count from config).
- Nutrition description: generic → "Baconator 890 Cal, Dave's Single
  560 Cal. Calories, protein, fat, carbs and sodium per item…"
- Breakfast description: count-led → "8 items from $1.69, Breakfast
  Baconator $4.59 — checked … Ends 10:30 AM at the latest."
- Product titles: "Wendy's X Price 2026" → "Wendy's X Price & Calories
  2026" where the result is ≤58 chars (all top products qualify:
  Dave's Single, Baconator, Spicy Chicken Sandwich, Classic Chocolate
  Frosty, Chicken Nuggets); long names keep the shorter form.
- Flagship, category, deals, kids, calculator titles/descriptions were
  already price-led, query-exact and in limits; unchanged.

## 5. Speed
- Heaviest HTML: flagship 213 KB, calculator 133 KB, nutrition 77 KB,
  desserts 75 KB, drinks 67 KB (before images).
- Images: 18 MB total → 8.1 MB. 30 oversized deal/combo/Everyday-Value
  images (202–578 KB each at 1920px, displayed as cards/thumbs) resized
  to 1024px wide, WebP quality 72: saved ~10 MB. Same 3:2 ratio, so
  width/height attributes stay correct. Hero (144 KB) untouched.
- Fonts: self-hosted, font-display: swap already; added preload for
  Inter + Fraunces woff2 in BaseLayout head.

## Verification (local build + crawl of dist/)
- `npm run build` passes: 102 pages built (103 HTML incl. Google
  verification file), sitemap unchanged at 101 URLs.
- 0 broken internal links. Titles: 102/102 unique, max 58 chars.
  Descriptions: 102/102 unique, 110–158 chars.
- One H1 per page (except Google verification file, as before).
- All JSON-LD parses. FAQ schema generated from the same arrays as the
  visible FAQs (unchanged mechanism; quick-answer blocks are plain text,
  not schema, so no mismatch risk).
- Every `<img>` has non-empty alt + width/height.
- dist/llms.txt exists; dist/robots.txt shows the explicit AI-crawler
  allows + sitemap line.

## Visible vs invisible
- Visible: quick-answer lines on home/category/allergen/nutrition/deals/
  kids/breakfast pages; faster image loading. Nothing else looks different.
- Invisible: alt text, OG/Twitter completion, llms.txt, robots allows,
  font preload, title/description wording in search results, schema text.

## Flags (not changed)
- Thursday "Closed" hours: unchanged, still needs Usman's re-check of
  locations.wendys.com.
- Image sitemap not added (integration limitation, see §1).
- 10 national drinks still unverified; allergens 13/158 variants.
- No domain/AdSense/contact email — Usman's decisions, untouched.

## Files changed
Text (connector push):
- src/components/ItemCard.astro, CategoryPage.astro, DealsBoard.astro
- src/layouts/BaseLayout.astro
- src/pages/index.astro, wendys-allergens.astro, wendys-nutrition.astro,
  wendys-deals.astro, wendys-kids-menu.astro, wendys-breakfast-menu.astro,
  item/[slug].astro, robots.txt.ts
- src/pages/llms.txt.ts (new)
- IMPROVEMENTS-2-2026-12-22.md (this report)

Binary (web upload, 30 recompressed WebP in public/images/):
biggie-bag-crispy-chicken, biggie-bag-double-stack,
biggie-bag-jr-bacon-cheeseburger, biggie-bag-jr-cheeseburger,
biggie-bites, biggie-bundle, cinnabon-pull-apart, combo-10pc-nuggets,
combo-3pc-tenders, combo-4pc-tenders, combo-asiago-ranch-club,
combo-baconator, combo-big-bacon-classic, combo-classic-chicken,
combo-daves, combo-grilled-chicken-wrap, combo-son-of-baconator,
combo-spicy-chicken, ev-bacon-double-stack, ev-crispy-chicken-blt,
ev-crispy-chicken-sandwich, ev-double-stack, ev-jr-bacon-cheeseburger,
ev-jr-cheeseburger-deluxe, ev-jr-cheeseburger, ev-jr-hamburger,
frosty-key-tag, holiday-box, homestyle-french-toast-sticks,
seasoned-potatoes (all .webp, same filenames/paths as before).
