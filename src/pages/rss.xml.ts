import type { APIRoute } from 'astro';
import { allPosts, postUrl } from '../lib/news';

const esc = (s: string) => s.replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[c]!);

/** RSS feed of news and events (maintenance has its own status line on the site). */
export const GET: APIRoute = async ({ site }) => {
  const posts = (await allPosts((p) => p.data.type !== 'maintenance')).slice(0, 30);
  const items = posts.map((p) => `
    <item>
      <title>${esc(p.data.title)}</title>
      <link>${new URL(postUrl(p), site)}</link>
      <guid>${new URL(postUrl(p), site)}</guid>
      <pubDate>${p.data.date.toUTCString()}</pubDate>
      <description>${esc(p.data.summary)}</description>
    </item>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
  <title>TU/e Supercomputing Center — News</title>
  <link>${site}</link>
  <description>News and events from the TU/e Supercomputing Center</description>${items}
</channel></rss>`, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
