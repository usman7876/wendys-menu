// robots.txt is generated, not a static file, so the Sitemap line always
// uses the site URL from astro.config.mjs — the one place the domain lives.
// Change the domain there and this updates itself.
export function GET({ site }) {
  const sitemap = new URL('sitemap-index.xml', site).href;
  const body = [
    '# Independent fan reference. Search and AI answer-engine crawlers are welcome.',
    'User-agent: *',
    'Allow: /',
    '',
    'User-agent: GPTBot',
    'Allow: /',
    '',
    'User-agent: ClaudeBot',
    'Allow: /',
    '',
    'User-agent: PerplexityBot',
    'Allow: /',
    '',
    'User-agent: Google-Extended',
    'Allow: /',
    '',
    `Sitemap: ${sitemap}`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
