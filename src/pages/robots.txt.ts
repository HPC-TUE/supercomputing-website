import type { APIRoute } from 'astro';

// Stays closed to search engines until launch: set PUBLIC_SITE_LIVE=1 for the production build.
export const GET: APIRoute = ({ site }) => new Response(
  import.meta.env.PUBLIC_SITE_LIVE === '1'
    ? `User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: ${new URL('sitemap-index.xml', site)}\n`
    : 'User-agent: *\nDisallow: /\n',
  { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
);
