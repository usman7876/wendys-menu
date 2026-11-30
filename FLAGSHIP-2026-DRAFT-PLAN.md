# Wendy's Prices 2026 — flagship rebuild DRAFT plan (not built, not deployed)

Prepared 2026-11-27 ~12:37 PKT. Do NOT build/deploy until Muhammad says NEXT.
Source of truth: `src/data/menu.json` — 155 items, 135 verified prices.
Checked: 799 S. High St, Columbus, OH — 22 Nov 2026; Kids + allergens 27 Nov 2026.
Current page: `src/pages/wendys-menu-prices.astro` is a category listing only — no stat tiles,
at-a-glance table, group costs, how-to-pay-less, methodology or 13 FAQs.

## Stat tiles (all verified in menu.json)
- Cheapest item: $1.19 — Honest Kids Fruit Punch / Apple Bites
- Dave's Single: $5.59 / 560 Cal
- Baconator: $7.89 / 890 Cal
- Kids' Meals from: $4.19 — Kids' Hamburger (530 Cal default meal)

## At-a-glance (verified)
- Dave's Single $5.59, Dave's Double $7.09, Baconator $7.89
- Spicy Chicken Sandwich $5.99, Chicken Nuggets 4pc $2.19 / 6pc $3.19 / 10pc $4.99
- Classic Chocolate Frosty Junior $1.39, Small $2.49, Medium $3.19, Large $3.49
- Natural-Cut Fries Junior $1.79, Small $2.39, Medium $2.99, Large $3.39
- Kids' Meals: Hamburger $4.19, Cheeseburger $4.49, 4PC Nuggets $4.69, 4PC Spicy Nuggets $4.69, 2PC Tenders $5.99

## Group costs — computed in code from menu.json, not by hand
Formula: total = sum(price x quantity), before tax, Columbus prices only.
- Meal for 2: 2x Dave's Single ($5.59) + 2x Medium Fries ($2.99) + 2x Medium Lemonade ($3.29) = $23.74
  (11.18 + 5.98 + 6.58)
- Meal for 4 (same basket x2): $47.48
- Family 2 adults + 2 kids: meal-for-2 $23.74 + 2x Kids' Hamburger meal $4.19 = $32.12
  (Kids meal already includes Jr Fries + Milk + toy; do not add fries/drinks for kids.)
- Most expensive single item in file: Cinnabon Pull-Apart 6-Pack $20.00; Family Chili $14.99.

## Sections to build (per Muhammad's 27 Nov brief, section 3/6)
1. H1, freshness label "Checked 22–27 Nov 2026", 2-sentence summary with bold numbers above.
2. 4 stat tiles above; jump-link contents.
3. Prices at a Glance table linking to category pages.
4. One section per category with intro + small table + link to full page.
5. Extras/add-ons: Baconator Fries $3.59, Chili Cheese Fries $3.59, Cheese Fries $3.19.
6. Group-cost table (above) with "estimate only, before tax" disclaimer + formula in a code comment.
7. How to pay less — only verified deals from /wendys-deals; no invented offers.
8. Methodology: one Columbus restaurant, order.wendys.com, dates above; prices vary by location.
9. 13 FAQs, answers in 2–3 sentences, number in first sentence where verified:
   How much is Dave's Single / Baconator / a Frosty / Kids' Meal / Nuggets / fries /
   a meal for two / a meal for four / the cheapest item / Dave's Double / Spicy Chicken /
   a large Frosty / Family Chili? Breakfast-price FAQ must answer "Not verified yet —
   checked after 10:30 AM breakfast end; Monday weekly check covers it."
10. FAQPage + Article + BreadcrumbList JSON-LD. No Product/Offer schema with fake ratings.
11. Disclaimer + author box (Editorial Team — no fake person), as on existing pages.

## Gaps to keep visible, not fill by guessing
- 20 prices Not verified yet: 10 breakfast items, 10 national drinks.
- 151 of 155 items not allergen-checked yet (only 4 verified 27 Nov).
- 10 calories not verified yet. Family Chili calorie discrepancy (530 item page vs 1,370 tile) shown as-is.
