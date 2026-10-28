import type { APIRoute } from 'astro';
import { allPosts, fmtDate, typeLabel, type Post } from '../../lib/news';
import { renderCard } from '../../lib/og';

export const prerender = true;

export async function getStaticPaths() {
  const posts = await allPosts();
  return posts.map((post) => ({ params: { slug: post.id }, props: { post } }));
}

export const GET: APIRoute = async ({ props }) => {
  const { post } = props as { post: Post };
  const png = await renderCard({ title: post.data.title, kicker: typeLabel[post.data.type], date: fmtDate(post.data.date, { day: 'numeric', month: 'long', year: 'numeric' }) });
  return new Response(png, { headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=31536000, immutable' } });
};
