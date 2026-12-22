import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import menuData from './src/data/menu.json' with { type: 'json' };

// Static site — no server, no database. Deploy the `dist/` folder
// to Vercel, Netlify, Cloudflare Pages, or any static host.
//
// trailingSlash: 'always' — every page address ends with a slash
// (/wendys-menu-prices/), matching the canonical tags, og:url and the
// sitemap. vercel.json permanently redirects the no-slash form to it.
export default defineConfig({
  site: 'https://wendys-menu-eight.vercel.app',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // lastmod = the verified data date, so Google can see when the
      // menu data last changed. One date for all pages, from menu.json.
      serialize(item) {
        item.lastmod = menuData.meta.data_date;
        return item;
      },
    }),
  ],
});
