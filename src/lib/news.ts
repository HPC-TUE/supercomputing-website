import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'news'>;

export const postUrl = (p: Post) => `/blog/${p.data.date.getUTCFullYear()}/${p.id}/`;

/** All posts, newest first (by publication date). */
export async function allPosts(filter?: (p: Post) => boolean) {
  const posts = await getCollection('news', filter);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Maintenance windows that are planned or ongoing at build/request time. */
export async function upcomingMaintenance(now = new Date()) {
  const posts = await getCollection('news', (p) => p.data.type === 'maintenance' && !!p.data.end && p.data.end >= now);
  return posts.sort((a, b) => (a.data.start?.valueOf() ?? 0) - (b.data.start?.valueOf() ?? 0));
}

export const fmtDate = (d: Date, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' }) =>
  new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Amsterdam', ...opts }).format(d);

export const typeLabel = { news: 'News', event: 'Event', maintenance: 'Maintenance' } as const;
