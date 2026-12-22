// One source of truth for dates and counts shown across the site.
//
// Everything here is derived from src/data/menu.json — the single verified
// data list. Pages must import these values instead of typing a date or a
// count by hand, so a weekly data update can never leave one page saying
// an old date while the footer says the new one.
//
// Historical dates that are true history (Kids' Meals first checked
// 27 Nov 2026, breakfast first verified 30 Nov 2026, policy pages last
// updated 22 Nov 2026, hours checked 22 Nov 2026) stay written as history
// where they belong; only CURRENT-data dates come from here.
import menuData from '../data/menu.json';
import { itemSlug } from './menuStats.js';

const { meta, items } = menuData;

const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_LONG = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

// "2026-12-21" -> "21 Dec 2026"
export function formatDateShort(iso) {
  if (!iso) return null;
  const [y, m, d] = iso.split('-');
  return `${Number(d)} ${MONTHS_SHORT[Number(m) - 1]} ${y}`;
}

// "2026-12-21" -> "21 December 2026"
export function formatDateLong(iso) {
  if (!iso) return null;
  const [y, m, d] = iso.split('-');
  return `${Number(d)} ${MONTHS_LONG[Number(m) - 1]} ${y}`;
}

export const DATA_DATE_ISO = meta.data_date;
export const DATA_DATE_SHORT = formatDateShort(meta.data_date);
export const DATA_DATE_LONG = formatDateLong(meta.data_date);
export const PRICE_BASIS = meta.price_basis;
export const KIDS_CHECKED_SHORT = formatDateShort(meta.kids_checked);
export const BREAKFAST_CHECKED_SHORT = formatDateShort(meta.breakfast_checked);

// --- Products vs variants -------------------------------------------------
// menu.json lists every size/flavour as its own item (a "variant"), named
// "Product — Variant" (for example "Classic Chocolate Frosty — Large").
// Grouping by the name before the first " — " gives the real product list:
// 78 products, 158 size/flavour variants. Distinct products that merely
// share a word stay distinct (Chili, Chili Cheese Fries and Family Chili
// are three products; each Cold Brew flavour is its own product).
export function productBaseName(itemName) {
  return itemName.split(' — ')[0].trim();
}

export function productSlug(itemName) {
  return itemSlug(productBaseName(itemName));
}

export function groupProducts(allItems) {
  const bySlug = new Map();
  for (const item of allItems) {
    const name = productBaseName(item.name);
    const slug = itemSlug(name);
    if (!bySlug.has(slug)) {
      bySlug.set(slug, { name, slug, category: item.category, variants: [] });
    }
    bySlug.get(slug).variants.push(item);
  }
  return [...bySlug.values()];
}

export const PRODUCTS = groupProducts(items);
export const PRODUCT_COUNT = PRODUCTS.length;
export const VARIANT_COUNT = items.length;
export const ITEM_COUNT = items.length;
export const PRICED_COUNT = items.filter((i) => i.price !== null && i.price !== undefined).length;
export const ALLERGEN_VERIFIED_COUNT = items.filter((i) => i.allergens).length;

// Honest headline count, used wherever a headline count is shown.
export const HEADLINE_COUNT = `${PRODUCT_COUNT} products, ${VARIANT_COUNT} size/flavour variants`;

// --- Open Graph images ----------------------------------------------------
// One generated preview image per category (text + brand colours only, no
// Wendy's logo or photos). Pages without their own fall back to the
// site-wide default in BaseLayout.
export const CATEGORY_OG_IMAGES = {
  Burgers: '/images/og/burgers.jpg',
  Chicken: '/images/og/chicken.jpg',
  Breakfast: '/images/og/breakfast.jpg',
  Sides: '/images/og/sides.jpg',
  Desserts: '/images/og/desserts.jpg',
  Drinks: '/images/og/drinks.jpg',
  Kids: '/images/og/kids.jpg',
};

export function categoryOgImage(category) {
  return CATEGORY_OG_IMAGES[category] || null;
}
