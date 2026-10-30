import type { APIRoute } from 'astro';
import { allPosts, postUrl } from '../lib/news';
const esc = (s: string) => s.replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[c]!);
export const GET: APIRoute = async ({ site }) => {
  const items = (await allPosts()).slice(0, 30).map((p) => `<item><title>${esc(p.data.title)}</title><link>${new URL(postUrl(p), site)}</link><guid>${new URL(postUrl(p), site)}</guid><pubDate>${p.data.date.toUTCString()}</pubDate><description>${esc(p.data.summary)}</description></item>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>TU/e Supercomputing Center</title><link>${site}</link><description>News, events and maintenance</description>${items}</channel></rss>`, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
