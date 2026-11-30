# TODO-verify — Wendy's Menu with Prices (USA)

Single source of truth: `src/data/menu.json` (157 items, checked 22–30 Nov 2026).
Price basis: one restaurant only — Wendy's, 799 S. High St, Columbus, OH 43206, Carryout, order.wendys.com, 22 Nov 2026 (Kids' Meals 27 Nov 2026; breakfast prices + Breakfast Burritos 30 Nov 2026).
Rule: a value not verified is `null` in `menu.json` and renders as "Not verified yet". Do not guess, do not copy a price from a third-party price site.

## 0. Weekly check 30 Nov 2026 — DONE (local; deploy pending, see §5)
- Checked order.wendys.com at 799 S. High St, Columbus, OH, breakfast hours (~7:00–7:05 AM EST). All 10 breakfast prices VERIFIED: Breakfast Baconator $4.59 (calories corrected 680 → 630), Sausage, Egg & Cheese Biscuit $3.99, Bacon, Egg & Cheese Biscuit $3.99, Sausage, Egg & Swiss Croissant $4.39, Bacon, Egg & Swiss Croissant $4.39, Seasoned Potatoes — Small $1.69, French Toast Sticks 4 PC $3.19, 6 PC $4.19, Honey Butter Biscuit $1.39, Sausage Biscuit $2.19.
- NEW items added: Breakfast Burrito, Bacon $4.59/700 Cal (https://order.wendys.com/us/en/menu/155/31599) and Breakfast Burrito, Sausage $4.59/820 Cal (https://order.wendys.com/us/en/menu/155/31644), both with allergens Milk/Egg/Soy/Wheat from the Nutrition tab.
- No other price changes; nothing removed. Frosty-ccino still not found. Peppermint seasonal items still present at unchanged prices.
- Family Chili tile still shows 1,370 Cal vs item-page 530 Cal — unchanged, still shown as 530 per the never-reconcile rule (see §3).
- Now 157 items, 147 priced, 10 unverified (national drinks only).

## 1. Prices not verified (10 items — price is null)

### National drinks — not sold standalone at the Columbus restaurant
- Coca-Cola, Coca-Cola Zero Sugar, Diet Coke, Sprite, Dr Pepper, Diet Dr Pepper, Barq's Root Beer, Fanta Orange, Minute Maid Light Lemonade, Hi-C Flashin' Fruit Punch
- These are available inside Coca-Cola Freestyle; the Freestyle price is not their standalone price. Do not use the Freestyle price as theirs.

## 2. Items not found at the sample restaurant — needs a morning / re-check
- Frosty-ccino — not in Frosty or Coffee categories at Columbus; no US price/calories found on wendys.com or order.wendys.com. Breakfast item, so re-check in the morning.
- Oatmeal Bar — not found on the official site (404). Not listed as a menu item.
- Iced Coffee (standalone) — no separate item; Cold Brew is the only iced coffee-type drink there.
- Iced Tea (standalone) — no item listed; wendys.com search for "iced tea" returned nothing.
- No fluid-ounce volumes shown for any drink — only Small / Medium / Large.

## 3. Discrepancies on Wendy's own pages — shown as-is, never reconciled
- Kids' 4PC Nuggets with Apple Bites: builder showed 290 Cal, while the parts shown (170 + 35 + 90) add to 295 Cal. Shown as 290 Cal.
- Kids' Meal prices: item detail pages show no price; prices come from the category tiles only. National menu shows no Kids' Meal prices or calories.
- Jr. Cheeseburger: 260 Cal in Biggie Deals vs 270 Cal in Everyday Value.
- Family Chili: category tile 1,370 Cal vs item page 530 Cal (site shows 530, item page). Re-confirmed 30 Nov 2026: tile still 1,370 Cal.
- 5 for $5 Cookie Bundle: site shows 1,670 Cal for 5 Sugar Cookies, but 5 × 330 = 1,650 Cal.
- Breakfast end: 11:00 AM "today" at this restaurant vs 10:30 AM latest nationally.
- Coca-Cola Freestyle: calories are a range 0–434 Cal, not one figure.
- No total bundle calories shown for Biggie / combos — per-component calories only, so bundle totals say "Not verified yet".
- No McDonald's prices found anywhere on mcdonalds.com — comparison page is calories only.

## 4. Allergens — 4 of 155 items verified 27 Nov 2026
- Verified from the Nutrition tab "Allergens*" section on order.wendys.com: Dave's Single (Milk, Egg, Sesame, Soy, Wheat), Spicy Chicken Sandwich (Milk, Egg, Sesame, Wheat), Chicken Nuggets — 4 pc with no dipping sauce (Wheat only), Classic Chocolate Frosty — Small (Milk, Soy; Ingredients tab: SOY Alaska/Hawaii only).
- Remaining 151 items: allergens NOT verified yet. Full per-item audit still to do, item by item from the official Nutrition tab — do not copy third-party tables.
- Nuggets allergen URL (https://order.wendys.com/us/en/menu/101/30635) differs from its menu URL in menu.json (…/101/32065) — flagged in the item note.

## 5. Done 27 Nov 2026 — Kids Menu + Price Calculator
- Kids Menu page — DONE. 5 Kids' Meals verified at Columbus 27 Nov 2026: Kids' 4PC Nuggets $4.69, Kids' 4 PC. Spicy Nuggets $4.69, Kids' Hamburger $4.19, Kids' Cheeseburger $4.49, Kids' 2 PC. Tenders $5.99. Calories shown are default meal totals (Jr Fries + Milk + toy). Page: /wendys-kids-menu.
- Price Calculator page — DONE. /wendys-price-calculator, 135 priced items, totals computed in code from menu.json only.
- Still missing:
  - Allergen Guide page — DONE 27 Nov 2026 (/wendys-allergens, 4 items verified, rest pending audit above).
  - Flagship "Wendy's Prices 2026" pattern — BUILT LOCALLY 30 Nov 2026, NOT LIVE YET (/wendys-menu-prices rebuilt: stat tiles, at-a-glance table, 7 per-category sections, extras, group-cost table computed in code — meal for 2 $23.74, meal for 4 $47.48, family 2+2 $32.12 before tax — how to pay less from verified deals, methodology, 13 FAQs, FAQPage + Article + BreadcrumbList JSON-LD; full 155-item board kept below). Deploy blocked 30 Nov: source ZIP upload approval timed out, nothing pushed; retry only when Muhammad says "try again".
  - Weekly check 30 Nov 2026: breakfast prices + 2 Breakfast Burritos verified and saved in menu.json locally (157 items, 147 priced). Deploy of the price-data changes only (menu.json + TODO-verify.md, NOT the flagship page file) attempted separately — see run notes in goal hidden_files.

## 6. Monthly re-check (1st of each month)
- Re-check all 135 verified prices at 799 S. High St, Columbus, OH on order.wendys.com.
- Update `menu.json` meta.price_checked / data_date and the "Checked" label on every page.
- Re-check breakfast prices in the morning, and re-check Frosty-ccino.
- Do not change a price from a competitor site or a national average.

Last updated: 30 Nov 2026, from menu.json checked 22–30 Nov 2026 (weekly check 30 Nov: breakfast prices verified, 2 Breakfast Burritos added).
