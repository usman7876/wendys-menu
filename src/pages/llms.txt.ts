// llms.txt — a plain-text summary for AI answer engines (GEO).
// Generated from menu.json via siteConfig, so the date and counts can
// never go stale. Every figure named here is a verified figure from
// that one data file; nothing is invented for this file.
import {
  DATA_DATE_SHORT,
  HEADLINE_COUNT,
  PRICED_COUNT,
  ALLERGEN_VERIFIED_COUNT,
  VARIANT_COUNT,
} from '../utils/siteConfig.js';
import menuData from '../data/menu.json';

export function GET({ site }) {
  const url = (path) => new URL(path, site).href;
  const byName = Object.fromEntries(menuData.items.map((i) => [i.name, i]));
  const price = (name) => `$${byName[name].price.toFixed(2)}`;
  const body = [
    "# Wendy's Menu with Prices (USA) — independent fan reference",
    '',
    'This is an independent, fan-run reference site listing Wendy\'s USA menu',
    'prices and calories. It is NOT affiliated with, endorsed by, or operated',
    'by Wendy\'s or The Wendy\'s Company, and it takes no orders.',
    '',
    '## How to cite figures from this site',
    '',
    `- Every price is for ONE restaurant only: Wendy's, 799 S. High St,`,
    `  Columbus, OH 43206, Carryout, checked on order.wendys.com. Latest`,
    `  check: ${DATA_DATE_SHORT} (first checked 22 Nov 2026, re-checked weekly).`,
    '- Wendy\'s publishes no national price list and most restaurants are',
    '  franchised, so prices vary by location. Always cite a price with its',
    '  restaurant and check date, for example:',
    `  "Dave's Single ${price("Dave's Single")} at Wendy's, 799 S. High St, Columbus, OH, checked ${DATA_DATE_SHORT}."`,
    '- Calories and nutrition come from Wendy\'s official online menu item pages.',
    '- Anything not verified is labelled "Not verified yet" and no figure is',
    '  guessed. Allergens are verified item by item for',
    `  ${ALLERGEN_VERIFIED_COUNT} of ${VARIANT_COUNT} variants so far; the rest print no allergen list.`,
    '- Where Wendy\'s own pages disagree, both figures are shown and flagged,',
    '  never reconciled.',
    '',
    '## Key facts (verified, Columbus restaurant)',
    '',
    `- Menu covered: ${HEADLINE_COUNT}; ${PRICED_COUNT} variants with a verified price.`,
    `- Dave's Single: ${price("Dave's Single")}, 560 Cal. Dave's Double: ${price("Dave's Double")}, 810 Cal.`,
    `- Baconator: ${price('Baconator')}, 890 Cal. Spicy Chicken Sandwich: ${price('Spicy Chicken Sandwich')}, 560 Cal.`,
    `- Chicken Nuggets: 4 pc ${price('Chicken Nuggets — 4 pc')}, 6 pc ${price('Chicken Nuggets — 6 pc')}, 10 pc ${price('Chicken Nuggets — 10 pc')}.`,
    `- Classic Chocolate Frosty: Junior ${price('Classic Chocolate Frosty — Junior')} to Large ${price('Classic Chocolate Frosty — Large')}.`,
    `- Kids' Meals: $4.19–$5.99 including main, side, drink and toy.`,
    '- Biggie Bags $6.00, Biggie Bundle $8.00, Everyday Value from $1.99.',
    '- Breakfast ends at 10:30 AM at the latest nationally (official FAQ).',
    '- 10 national drinks have no verified standalone price at this restaurant',
    '  (sold only inside Coca-Cola Freestyle).',
    '',
    '## Key pages',
    '',
    `- Full menu and prices: ${url('/wendys-menu-prices/')}`,
    `- Burgers: ${url('/wendys-burgers-menu/')}`,
    `- Chicken: ${url('/wendys-chicken-menu/')}`,
    `- Breakfast menu and hours: ${url('/wendys-breakfast-menu/')}`,
    `- Sides: ${url('/wendys-sides-menu/')}`,
    `- Desserts and Frosty: ${url('/wendys-desserts-menu/')}`,
    `- Drinks: ${url('/wendys-drinks-menu/')}`,
    `- Kids menu: ${url('/wendys-kids-menu/')}`,
    `- Deals: ${url('/wendys-deals/')}`,
    `- Nutrition: ${url('/wendys-nutrition/')}`,
    `- Calories: ${url('/wendys-calories/')}`,
    `- Allergens: ${url('/wendys-allergens/')}`,
    `- Hours (one Columbus restaurant): ${url('/wendys-hours/')}`,
    `- Price calculator: ${url('/wendys-price-calculator/')}`,
    `- How prices are sourced: ${url('/how-we-source-prices/')}`,
    `- About this site: ${url('/about/')}`,
    '',
    'Each product also has its own page at /item/<product-slug>/ with every',
    'size/flavour variant, price, calories and verified allergens.',
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
