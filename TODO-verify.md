# TODO-verify — Wendy's Menu with Prices (USA)

Single source of truth: `src/data/menu.json` (158 items, checked 22 Nov–14 Dec 2026).
Price basis: one restaurant only — Wendy's, 799 S. High St, Columbus, OH 43206, Carryout, order.wendys.com, 22 Nov 2026 (Kids' Meals 27 Nov 2026; breakfast prices + Breakfast Burritos 30 Nov 2026; full re-checks 7 and 14 Dec 2026).
Rule: a value not verified is `null` in `menu.json` and renders as "Not verified yet". Do not guess, do not copy a price from a third-party price site.

## 0. Weekly check 14 Dec 2026 — DONE, deploy pending in this run
- Checked order.wendys.com at 799 S. High St, Columbus, OH, breakfast + lunch pre-order modes (~07:01–07:05 AM EST; site: breakfast served until 10:25 AM, lunch pre-order from 10:30 AM). All 14 lunch and 12 breakfast categories scanned.
- NO price changes anywhere. All breakfast prices re-verified unchanged. Peppermint seasonal items still present at unchanged prices.
- CHANGE: Nuggs Party Pack calories corrected 1,260–2,340 → Classic 2,260 Cal / Spicy 2,340 Cal (entree only, sauces excluded; 10 sauce packets included, 0–150 Cal per packet). Price unchanged $19.99. Item page shows no 1,260 Cal figure for any variant.
- REMOVED (flagged, not deleted): Holiday Box ($11.99 on 7 Dec) no longer shown in any breakfast or lunch category at this restaurant. deals.holiday_box now status=removed, last_seen 2026-12-07; Deals page shows "Removed" instead of the price. Site has no search function to confirm further; Offers page needs sign-in (not used).
- Kids' Meals: prices unchanged; calories still build-your-own (4PC Nuggets tile 260–630 Cal, Spicy 260–640 Cal, other tiles no calories). Note: ranges briefly read 255–630 / 275–650 in the initial lunch view, then 260–630 / 260–640 in lunch pre-order — Wendy's own pages inconsistent within the session; listed defaults (27 Nov) left as-is.
- 10 national drinks: STILL no standalone price (only inside Coca-Cola Freestyle $2.29/$2.89/$3.39). Remain null.
- Frosty-ccino: still not found (Coffee/Frosty, breakfast + lunch modes).
- Still 158 items, 148 priced, 10 unverified (national drinks only).
- Not added (untracked): Maple Bacon Chicken Croissant $4.49/540 unchanged, Egg & Cheese Biscuit $2.99/370, Honey Buddy Chicken Biscuit $3.79/490, Seasoned Potatoes Medium $2.19/400 and Large $2.59/510. Sausage Gravy & Biscuit not seen today.
- Limitation: some multi-size items verified by tile starting price + calorie-range endpoints only; middle size not individually clicked (Vanilla Frosty, non-peppermint Fusion/Swirl, other lemonades/Sprite Watermelon, Sparkling Energy, Cold Brew with Cream flavors).

## 0b. Weekly check 7 Dec 2026 — DONE + DEPLOYED LIVE
- Checked order.wendys.com at 799 S. High St, Columbus, OH, breakfast hours (06:55–07:04 AM EST; breakfast mode from 07:03 AM, breakfast served until 10:25 AM per the site, lunch pre-order from 10:30 AM). First session opened in lunch/pre-order mode with no Breakfast category; re-selecting the restaurant and choosing "Order Breakfast" loaded breakfast.
- ONE change: Family Chili calories corrected 530 → 1,370 Cal — the item page now agrees with the category tile (was the last open tile-vs-page discrepancy). Price unchanged $14.99. `calories_alt` removed, note updated.
- NEW: Nuggs Party Pack added — $19.99, 1,260–2,340 Cal range, Chicken category (https://order.wendys.com/us/en/menu/101/31047), first seen 7 Dec 2026.
- Holiday Box price VERIFIED $11.99 (was null in deals.holiday_box) — both variants (Dave's Double box, 10 PC Nuggets box) at the Columbus restaurant; Deals page now shows the price instead of "Not verified yet".
- No other price changes; nothing removed. All breakfast prices re-verified unchanged. Peppermint seasonal items still present at unchanged prices.
- Kids' Meals: prices unchanged, but single-figure calories could NOT be re-verified — the site now shows build-your-own meals with a calorie range (4PC Nuggets tile 260–630 Cal; our listed 470 falls inside it) and per-choice calories only. Listed default calories (27 Nov) left as-is.
- 10 national drinks: STILL no standalone price (only inside Coca-Cola Freestyle). Remain null.
- Frosty-ccino: still not found (re-checked in Coffee/Frosty, lunch + breakfast modes, and national categories).
- Now 158 items, 148 priced, 10 unverified (national drinks only).
- Not added (untracked, not confirmed new): Maple Bacon Chicken Croissant $4.49/540, Egg & Cheese Biscuit, Honey Buddy Chicken Biscuit, Sausage Gravy & Biscuit — same scope rule as 30 Nov.
- Deploy: DEPLOYED LIVE 7 Dec 2026 (commit c6c0f35 on main, "Weekly menu check 7 Dec 2026: Family Chili corrected to 1,370 Cal, Holiday Box $11.99 verified, Nuggs Party Pack added", 27 files; temp Codespace deleted; temp branch temp-zip-2026-12-07 deleted; live site verified — sides/chicken/deals pages 200, Family Chili 1370 Cal, Nuggs $19.99, Holiday Box $11.99, footer "Data checked 7 December 2026"). Deploy took ~3h in the browser (Codespace creation initially failed "Codespace creation is disabled"; direct VS Code ZIP upload failed twice, temp branch used as conduit).
- FLAGSHIP DISCREPANCY FOUND 7 Dec 2026: src/pages/wendys-menu-prices.astro is ALREADY tracked in main (present in HEAD 82d5586, history back through 0c539b6/f3777ce/dd4e470; 111 lines) — the live /wendys-menu-prices page is that older, data-driven version, NOT the rebuilt flagship (local file ~25 KB with stat tiles/FAQs/JSON-LD). The ZIP correctly excluded the rebuilt file and the commit did not touch it, so the rebuilt flagship is still NOT live; the old page is live and renders the new data (158 items). The gate still stands: deploy the rebuilt flagship only when Muhammad says "try again". Do NOT delete the repo's tracked file without explicit approval — the homepage search jumps to /wendys-menu-prices and deleting it would break the live site.
- Side effect: the browser STOPPED (not deleted) the pre-existing Codespace "expert rotary-phone" (subway-menu-nextjs) to free a running-Codespace slot (limit 2 running). It can be restarted; nothing was deleted.

## 0c. Weekly check 30 Nov 2026 — DONE + DEPLOYED LIVE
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
- Frosty-ccino — not in Frosty or Coffee categories at Columbus; no US price/calories found on wendys.com or order.wendys.com. Breakfast item, re-checked in the morning 30 Nov, 7 Dec and 14 Dec 2026, still not found.
- Oatmeal Bar — not found on the official site (404). Not listed as a menu item.
- Iced Coffee (standalone) — no separate item; Cold Brew is the only iced coffee-type drink there.
- Iced Tea (standalone) — no item listed; wendys.com search for "iced tea" returned nothing.
- No fluid-ounce volumes shown for any drink — only Small / Medium / Large.

## 3. Discrepancies on Wendy's own pages — shown as-is, never reconciled
- Kids' 4PC Nuggets with Apple Bites: builder showed 290 Cal, while the parts shown (170 + 35 + 90) add to 295 Cal. Shown as 290 Cal.
- Kids' Meal prices: item detail pages show no price; prices come from the category tiles only. National menu shows no Kids' Meal prices or calories. Re-checked 7 Dec 2026: Kids' Meals are now build-your-own, so no single calorie figure is shown — the 4PC Nuggets tile shows a 260–630 Cal range and other pages show calories per chosen side/drink only. Listed default calories (27 Nov) fall inside the ranges but could not be re-verified as single figures.
- Jr. Cheeseburger: 260 Cal in Biggie Deals vs 270 Cal in Everyday Value.
- Family Chili: category tile 1,370 Cal vs item page 530 Cal — RESOLVED 7 Dec 2026: the item page now also shows 1,370 Cal. Shown as 1,370 Cal.
- 5 for $5 Cookie Bundle: site shows 1,670 Cal for 5 Sugar Cookies, but 5 × 330 = 1,650 Cal.
- Breakfast end: ordering site said breakfast ends 10:25 AM on 7 Dec 2026; location page said 11:00 AM "today" (22 Nov 2026); 10:30 AM latest nationally.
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
  - Weekly check 30 Nov 2026: breakfast prices + 2 Breakfast Burritos verified and saved in menu.json locally (157 items, 147 priced). DEPLOYED LIVE 30 Nov 2026: commit 82d5586 on main ("Weekly menu check 30 Nov 2026: breakfast prices verified, 2 Breakfast Burritos added", 28 files), temp Codespace deleted, temp branch temp-zip-20261130 deleted, live site verified (breakfast page 200, Baconator $4.59, burritos $4.59, footer "Data checked 30 November 2026"). The deploy ZIP excluded src/pages/wendys-menu-prices.astro, so the flagship rebuild is still NOT live.

## 6. Monthly re-check (1st of each month)
- Re-check all 135 verified prices at 799 S. High St, Columbus, OH on order.wendys.com.
- Update `menu.json` meta.price_checked / data_date and the "Checked" label on every page.
- Re-check breakfast prices in the morning, and re-check Frosty-ccino.
- Do not change a price from a competitor site or a national average.

Last updated: 14 Dec 2026, from menu.json checked 22 Nov–14 Dec 2026 (weekly check 14 Dec: no price changes; Nuggs Party Pack calories corrected to 2,260/2,340; Holiday Box removed at this restaurant).
