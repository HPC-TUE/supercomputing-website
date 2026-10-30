import type { APIRoute } from 'astro';
import fs from 'node:fs/promises';
import path from 'node:path';
import { getEntry } from 'astro:content';

export const prerender = false;

/**
 * POST /api/syndicate-linkedin  { "slug": "<article slug>" }
 *
 * Builds the LinkedIn Posts API request for an article that has "Publish to LinkedIn" enabled in the CMS.
 *
 * SAFE BY DEFAULT — DRY RUN: nothing is sent unless *all* of these are set in .env:
 *   LINKEDIN_LIVE=1, LINKEDIN_ACCESS_TOKEN=<OAuth token with w_organization_social>, LINKEDIN_AUTHOR_URN=urn:li:organization:<id>
 * In dry-run mode the exact request is written to .linkedin-outbox/ and returned to the dashboard.
 * Optionally forwards the payload to an n8n webhook (N8N_WEBHOOK_URL) — also only when LINKEDIN_LIVE=1.
 */
const LINKEDIN_API = 'https://api.linkedin.com/rest/posts';
const LINKEDIN_VERSION = '202509'; // LinkedIn-Version header (YYYYMM); update when LinkedIn retires it.

export const POST: APIRoute = async ({ request, site }) => {
  const { slug } = await request.json().catch(() => ({}));
  if (!slug) return json({ error: 'Missing "slug"' }, 400);

  const post = await getEntry('news', String(slug));
  if (!post) return json({ error: `No article "${slug}"` }, 404);
  const li = post.data.linkedin;
  if (!li?.publish) return json({ error: 'This article does not have "Publish to LinkedIn" enabled in the CMS.' }, 409);
  if (!li.summary.trim()) return json({ error: 'The LinkedIn post text is empty — write it in the CMS first.' }, 409);

  const base = import.meta.env.PUBLIC_SITE_URL || site?.toString() || 'http://localhost:4321/';
  const articleUrl = new URL(`/blog/${post.data.date.getUTCFullYear()}/${post.id}/`, base).toString();
  const imageUrl = new URL(`/og/${post.id}.png`, base).toString();
  const author = import.meta.env.LINKEDIN_AUTHOR_URN || 'urn:li:organization:<SCC-PAGE-ID>';

  // LinkedIn Posts API (https://learn.microsoft.com/linkedin/marketing/community-management/shares/posts-api)
  const payload = {
    author,
    commentary: `${li.summary.trim()}\n\n${articleUrl}`,
    visibility: 'PUBLIC',
    distribution: { feedDistribution: 'MAIN_FEED', targetEntities: [], thirdPartyDistributionChannels: [] },
    content: { article: { source: articleUrl, title: post.data.title, description: post.data.summary.slice(0, 250), thumbnail: '<image URN after uploading the card via the Images API>' } },
    lifecycleState: 'PUBLISHED',
    isReshareDisabledByAuthor: false,
  };
  const request_ = {
    method: 'POST', url: LINKEDIN_API,
    headers: { Authorization: 'Bearer <LINKEDIN_ACCESS_TOKEN>', 'LinkedIn-Version': LINKEDIN_VERSION, 'X-Restli-Protocol-Version': '2.0.0', 'Content-Type': 'application/json' },
    body: payload,
  };

  const live = import.meta.env.LINKEDIN_LIVE === '1' && import.meta.env.LINKEDIN_ACCESS_TOKEN && import.meta.env.LINKEDIN_AUTHOR_URN;
  const record = { at: new Date().toISOString(), mode: live ? 'live' : 'dry-run', slug: post.id, previewImage: imageUrl, request: request_ };

  // Always keep a local audit trail of what was (or would have been) posted.
  const outbox = path.join(process.cwd(), '.linkedin-outbox');
  await fs.mkdir(outbox, { recursive: true });
  const file = path.join(outbox, `${record.at.replace(/[:.]/g, '-')}-${post.id}.json`);
  await fs.writeFile(file, JSON.stringify(record, null, 2));

  if (!live) {
    return json({ ok: true, mode: 'dry-run', message: 'Dry run — nothing was sent to LinkedIn. The request below was saved to the local outbox.', outboxFile: path.relative(process.cwd(), file), ...record });
  }

  // Live mode (disabled unless explicitly configured): post via n8n if configured, otherwise directly.
  if (import.meta.env.N8N_WEBHOOK_URL) {
    const r = await fetch(import.meta.env.N8N_WEBHOOK_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ articleUrl, imageUrl, title: post.data.title, summary: li.summary, payload }) });
    return json({ ok: r.ok, mode: 'live-n8n', status: r.status }, r.ok ? 200 : 502);
  }
  const r = await fetch(LINKEDIN_API, { method: 'POST', headers: { ...request_.headers, Authorization: `Bearer ${import.meta.env.LINKEDIN_ACCESS_TOKEN}` }, body: JSON.stringify({ ...payload, content: { article: { ...payload.content.article, thumbnail: undefined } } }) });
  const postUrn = r.headers.get('x-restli-id');
  return json({ ok: r.ok, mode: 'live', status: r.status, postUrl: postUrn ? `https://www.linkedin.com/feed/update/${postUrn}/` : undefined }, r.ok ? 200 : 502);
};

const json = (data: unknown, status = 200) => new Response(JSON.stringify(data, null, 2), { status, headers: { 'Content-Type': 'application/json' } });
