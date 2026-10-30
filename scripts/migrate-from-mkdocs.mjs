#!/usr/bin/env node
/**
 * One-way migration from the MkDocs site (read-only) into this Astro project.
 *
 *   node scripts/migrate-from-mkdocs.mjs [path-to-supercomputing.tue.nl]
 *
 * Reads the MkDocs repository and (re)generates:
 *   src/content/docs/docs/umbrella/**   Umbrella documentation for Starlight
 *   src/content/news/{articles,events,maintenance}/*.md   newsroom content
 *   src/content/pages/*.md              long-form pages (e.g. Spike-1)
 *   src/data/*.json                     team, media, keynotes, authors, sidebar
 *   public/{assets,blog,legacy,fonts}   images, logos and downloadable files
 *
 * The source repository is never modified.
 */
import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SRC = path.resolve(process.argv[2] ?? path.join(ROOT, '..', 'supercomputing.tue.nl'));
const DOCS = path.join(SRC, 'docs');
const LIVE = 'https://supercomputing.tue.nl/';

if (!fs.existsSync(path.join(SRC, 'mkdocs.yml'))) {
  console.error(`Not an MkDocs repository: ${SRC}`);
  process.exit(1);
}

const stats = { docs: 0, posts: 0, assets: 0, warnings: [] };
const warn = (msg) => stats.warnings.push(msg);

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const read = (p) => fs.readFileSync(p, 'utf8').replace(/^﻿/, '');
const write = (p, s) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };
const copy = (from, to) => { fs.mkdirSync(path.dirname(to), { recursive: true }); fs.copyFileSync(from, to); stats.assets++; };
const rmrf = (p) => fs.rmSync(p, { recursive: true, force: true });
const walk = (dir) => fs.existsSync(dir)
  ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
      e.name.startsWith('.') && e.name !== '.nav.yml' ? [] :
      e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)])
  : [];

function splitFrontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { data: {}, body: text };
  let data = {};
  try { data = yaml.load(m[1]) ?? {}; } catch (e) { warn(`YAML error: ${e.message.split('\n')[0]}`); }
  return { data, body: text.slice(m[0].length) };
}

const dump = (data) => yaml.dump(data, { lineWidth: 120, noRefs: true, quotingType: '"' }).trimEnd();
const withFrontmatter = (data, body) => `---\n${dump(data)}\n---\n\n${body.trim()}\n`;

/** Material for MkDocs / Python-Markdown style slug. */
const slugify = (s) => String(s).toLowerCase()
  .normalize('NFKD').replace(/[̀-ͯ]/g, '')
  .replace(/[^\w\s-]/g, '').trim().replace(/[\s_]+/g, '-').replace(/-+/g, '-');

/** Path segment slug used for Starlight URLs (keeps dots and underscores out of URLs). */
const segSlug = (s) => s.toLowerCase().replace(/[^a-z0-9._-]+/g, '-').replace(/^-+|-+$/g, '');

// js-yaml reads naive timestamps ("2026-10-26T14:30:00") as UTC; their UTC fields are the original local
// wall-clock time in Eindhoven, so keep them naive ("YYYY-MM-DDTHH:mm") instead of converting to UTC.
const toIso = (v) => v instanceof Date ? v.toISOString().slice(0, 16) : v;
const toDay = (v) => v instanceof Date ? v.toISOString().slice(0, 10) : String(v).slice(0, 10);
const deepIso = (v) => Array.isArray(v) ? v.map(deepIso)
  : v instanceof Date ? toIso(v)
  : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, deepIso(x)]))
  : v;

// ---------------------------------------------------------------------------
// URL mapping (source file -> new URL)
// ---------------------------------------------------------------------------

const docUrl = new Map();   // abs .md path -> URL
const assetUrl = (abs) => {
  const rel = path.relative(DOCS, abs).split(path.sep).join('/');
  if (rel.startsWith('assets/')) return '/' + rel;                       // copied 1:1 to public/assets
  if (rel.startsWith('blog/posts/')) return '/' + rel.replace('blog/posts/', 'blog/');
  return '/legacy/' + rel;
};
const PORTAL = {
  'index.md': '/', 'contact.md': '/contact/', 'hpc-school.md': '/hpc-school/', 'expertise.md': '/expertise/',
  'media.md': '/media/', 'platforms/index.md': '/platforms/', 'spike-1/index.md': '/spike-1/',
  'blog/index.md': '/blog/',
};

function resolveLink(target, fromFile) {
  if (/^([a-z]+:|#|\/|mailto:|tel:)/i.test(target)) return target;
  const [p, hash = ''] = target.split('#');
  if (!p) return target;
  const abs = path.resolve(path.dirname(fromFile), decodeURIComponent(p));
  const anchor = hash ? '#' + hash : '';
  if (/\.md$/i.test(p)) {
    if (docUrl.has(abs)) return docUrl.get(abs) + anchor;
    const rel = path.relative(DOCS, abs).split(path.sep).join('/');
    if (PORTAL[rel]) return PORTAL[rel] + anchor;
    warn(`Unmapped page link ${rel} (from ${path.relative(DOCS, fromFile)}) -> live site`);
    return LIVE + rel.replace(/(index)?\.md$/, '') + anchor;
  }
  if (fs.existsSync(abs) && fs.statSync(abs).isFile()) {
    const url = assetUrl(abs);
    const dest = path.join(ROOT, 'public', url.replace(/^\//, ''));
    if (!fs.existsSync(dest)) copy(abs, dest);
    return url + anchor;
  }
  // Directory links (e.g. "steps/jobs/") -> try index.md
  const idx = path.join(abs, 'index.md');
  if (docUrl.has(idx)) return docUrl.get(idx) + anchor;
  // MkDocs directory-URL style links ("../step-1/") are relative to the page URL, not the file.
  if (!fromFile.endsWith('index.md')) {
    const fromUrlDir = fromFile.replace(/\.md$/, '');
    const viaUrl = path.resolve(fromUrlDir, decodeURIComponent(p)).replace(/\/$/, '');
    for (const c of [viaUrl + '.md', path.join(viaUrl, 'index.md')]) if (docUrl.has(c)) return docUrl.get(c) + anchor;
  }
  warn(`Missing link target ${target} (from ${path.relative(DOCS, fromFile)})`);
  return target;
}

// ---------------------------------------------------------------------------
// Markdown conversion (Python-Markdown / pymdownx / Material -> CommonMark + Starlight)
// ---------------------------------------------------------------------------

const ASIDE = {
  note: 'note', info: 'note', abstract: 'note', summary: 'note', example: 'note', question: 'note',
  quote: 'note', shell: 'note', tip: 'tip', success: 'tip', hint: 'tip', important: 'tip',
  warning: 'caution', caution: 'caution', attention: 'caution', danger: 'danger', failure: 'danger',
  error: 'danger', bug: 'danger',
};

function inlineSnippets(text, fromFile, depth = 0) {
  return text.replace(/^([ \t]*)--8<--\s+"([^"]+)"[ \t]*$/gm, (_, indent, ref) => {
    const candidates = [path.resolve(path.dirname(fromFile), ref), path.resolve(DOCS, ref)];
    const file = candidates.find((c) => fs.existsSync(c));
    if (!file || depth > 5) { warn(`Snippet not found: ${ref}`); return ''; }
    const inner = inlineSnippets(read(file), file, depth + 1);
    return inner.split('\n').map((l) => (l ? indent + l : l)).join('\n');
  });
}

const indentOf = (l) => l.match(/^[ \t]*/)[0].replace(/\t/g, '    ').length;
const dedent = (lines, n) => lines.map((l) => (l.trim() === '' ? '' : l.replace(new RegExp(`^ {0,${n}}`), '')));

/** Converts admonitions, collapsibles and content tabs. Returns { lines, depth }. */
function convertBlocks(lines) {
  const out = [];
  let maxDepth = 0;
  let fence = null;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const f = line.match(/^\s*(```+|~~~+)/);
    if (f) { if (!fence) fence = f[1]; else if (line.trim().startsWith(fence)) fence = null; out.push(line); continue; }
    if (fence) { out.push(line); continue; }

    const adm = line.match(/^(\s*)(!!!|\?\?\?\+?)\s+([\w-]+)((?:\s+(?:inline|end))*)(?:\s+"([^"]*)")?\s*$/);
    const tab = line.match(/^(\s*)===\+?\s+"([^"]*)"\s*$/);
    if (!adm && !tab) { out.push(line); continue; }

    const base = indentOf(line);
    const body = [];
    let j = i + 1;
    for (; j < lines.length; j++) {
      const l = lines[j];
      if (l.trim() === '' || indentOf(l) >= base + 4) body.push(l); else break;
    }
    while (body.length && body[body.length - 1].trim() === '') body.pop();
    const inner = convertBlocks(dedent(body, base + 4).map((l) => (l ? ' '.repeat(0) + l : l)));
    const pad = ' '.repeat(base);
    const content = inner.lines.map((l) => (l ? pad + l : l));

    if (tab) {
      out.push(`${pad}**${tab[2]}**`, '', ...content, '');
      maxDepth = Math.max(maxDepth, inner.depth);
    } else if (adm[2].startsWith('???')) {
      const title = adm[5] || adm[3].replace(/^\w/, (c) => c.toUpperCase());
      out.push(`${pad}<details${adm[2] === '???+' ? ' open' : ''}>`, `${pad}<summary>${title}</summary>`, '', ...content, '', `${pad}</details>`, '');
      maxDepth = Math.max(maxDepth, inner.depth);
    } else {
      const depth = inner.depth + 1;
      const colons = ':'.repeat(2 + depth);
      const kind = ASIDE[adm[3].toLowerCase()] ?? 'note';
      const title = adm[5] === undefined ? '' : adm[5] === '' ? '' : `[${adm[5]}]`;
      out.push(`${pad}${colons}${kind}${title}`, ...content, `${pad}${colons}`, '');
      maxDepth = Math.max(maxDepth, depth);
    }
    i = j - 1;
  }
  return { lines: out, depth: maxDepth };
}

/** Applies inline transforms outside fenced code blocks. */
function mapOutsideCode(text, fn) {
  const parts = text.split(/(^[ \t]*(?:```|~~~)[\s\S]*?^[ \t]*(?:```|~~~)[ \t]*$)/m);
  return parts.map((p, i) => (i % 2 ? p : fn(p))).join('');
}

const ATTR = /\{\s*:?\s*(?:(?:[.#][\w-]+|[\w-]+(?:=(?:"[^"]*"|'[^']*'|[^\s}]+))?)\s*)+\}/g;

function convertMarkdown(body, fromFile) {
  let text = inlineSnippets(body, fromFile);
  text = text.replace(/^\*\[[^\]]+\]:.*$/gm, '');                       // abbreviation definitions
  text = convertBlocks(text.split('\n')).lines.join('\n');
  // Code-fence languages the highlighter does not know: Slurm job scripts are shell scripts.
  text = text.replace(/^(\s*(?:```|~~~)+)\s*(slurm|sbatch)\b/gim, '$1bash').replace(/^(\s*(?:```|~~~)+)\s*(mathematica|output|console-output)\b/gim, '$1txt');
  text = mapOutsideCode(text, (t) => {
    // md_in_html wrappers: keep the inner Markdown, drop the wrapper tags.
    const out = [];
    const stack = [];
    for (const line of t.split('\n')) {
      const open = line.match(/^\s*<(div|figure|span|section)\b[^>]*\bmarkdown(?:="?1"?)?[^>]*>\s*$/);
      if (open) { stack.push(open[1]); continue; }
      const close = line.match(/^\s*<\/(div|figure|span|section)>\s*$/);
      if (close && stack.length && stack[stack.length - 1] === close[1]) { stack.pop(); continue; }
      out.push(line);
    }
    t = out.join('\n');
    t = t.replace(/<figcaption>([\s\S]*?)<\/figcaption>/g, '\n*$1*\n');
    t = t.replace(/:(?:material|octicons|fontawesome|simple)-[a-z0-9-]+:(\{[^}]*\})?\s?/g, '');
    t = t.replace(ATTR, '');
    t = t.replace(/(^|[^\w^])\^([A-Za-z0-9]+)\^/g, '$1<sup>$2</sup>');
    t = t.replace(/\+\+([a-z0-9]+(?:\+[a-z0-9]+)*)\+\+/gi, (_, k) => '<kbd>' + k.split('+').map((x) => x[0].toUpperCase() + x.slice(1)).join('+') + '</kbd>');
    // Links and images: ](target) and src/href attributes.
    t = t.replace(/(!?\[[^\]]*\]\()\s*<?([^)\s>]+)>?((?:\s+"[^"]*")?\))/g, (_, a, target, b) => a + resolveLink(target, fromFile) + b);
    t = t.replace(/\b(src|href)="([^"]+)"/g, (_, attr, target) => `${attr}="${resolveLink(target, fromFile)}"`);
    return t;
  });
  return text.replace(/\n{3,}/g, '\n\n');
}

function extractTitle(body) {
  const m = body.match(/^\s*#\s+(.+?)\s*#*\s*$/m);
  return m ? m[1].replace(/\{[^}]*\}\s*$/, '').trim() : null;
}
const stripFirstH1 = (body) => body.replace(/^\s*#\s+.+$/m, '').replace(/^\s+/, '');

// ---------------------------------------------------------------------------
// 1. Static assets and fonts
// ---------------------------------------------------------------------------

for (const d of ['public/assets', 'public/blog', 'public/legacy', 'src/content/docs', 'src/content/news', 'src/content/pages', 'src/data/generated']) rmrf(path.join(ROOT, d));

for (const f of walk(path.join(DOCS, 'assets'))) {
  if (/\.(css|js)$/.test(f)) continue;
  copy(f, path.join(ROOT, 'public', path.relative(DOCS, f)));
}
// Theme images referenced by posts (e.g. the default maintenance image) live in the MkDocs theme folder.
for (const f of walk(path.join(SRC, 'overrides/assets/images')))
  if (/\.(png|jpe?g|webp|svg|gif)$/i.test(f)) copy(f, path.join(ROOT, 'public/assets/images', path.relative(path.join(SRC, 'overrides/assets/images'), f)));
const fontsSrc = path.join(SRC, 'overrides/assets/fonts');
for (const f of ['Lato-Regular.ttf', 'Lato-Bold.ttf', 'Lato-Light.ttf', 'Lato-Italic.ttf', 'Gilroy-Bold.ttf', 'Gilroy-Regular.ttf', 'Gilroy-Bold.woff2', 'RobotoMono-Regular.ttf'])
  if (fs.existsSync(path.join(fontsSrc, f))) copy(path.join(fontsSrc, f), path.join(ROOT, 'public/fonts', f));
for (const f of ['logo.svg', 'logo-full.svg', 'favicon.ico'])
  if (fs.existsSync(path.join(SRC, 'overrides/assets/images', f))) copy(path.join(SRC, 'overrides/assets/images', f), path.join(ROOT, 'public', f === 'favicon.ico' ? f : 'brand/' + f));

// ---------------------------------------------------------------------------
// 2. Umbrella documentation -> Starlight
// ---------------------------------------------------------------------------

const DOC_SRC = path.join(DOCS, 'documentation');
const docFiles = walk(DOC_SRC).filter((f) => f.endsWith('.md'));
const docSlug = (abs) => {
  const rel = path.relative(DOC_SRC, abs).split(path.sep).join('/').replace(/\.md$/, '');
  const segs = rel.split('/').map(segSlug).filter((s, i, a) => !(s === 'index' && i === a.length - 1));
  return ['documentation', ...segs].join('/');
};
for (const f of docFiles) docUrl.set(f, '/' + docSlug(f) + '/');

// Blog posts are linked from docs too: register their URLs first.
const POST_SRC = path.join(DOCS, 'blog/posts');
const postFiles = walk(POST_SRC).filter((f) => f.endsWith('.md'));
const postMeta = new Map();
for (const f of postFiles) {
  const { data, body } = splitFrontmatter(read(f));
  const title = data.title ?? extractTitle(body) ?? path.basename(f, '.md');
  const slug = String(data.slug ?? slugify(title));
  postMeta.set(f, { data, body, title, slug });
  const d = data.date?.created ?? data.date;
  docUrl.set(f, `/blog/${new Date(d).getUTCFullYear()}/${slug}/`);
}

for (const f of docFiles) {
  // Drafts stay unpublished, except this page: it is marked draft but public on the live site.
  const { data, body } = splitFrontmatter(read(f));
  if (data.draft && !f.endsWith('recipes/ansys-workbench.md')) continue;
  const title = data.title ?? extractTitle(body) ?? path.basename(f, '.md');
  const h1 = extractTitle(body);
  const fm = { title: h1 && data.title && h1 !== data.title ? h1 : title, slug: docSlug(f) };
  if (data.description) fm.description = String(data.description).trim();
  if (data.tags?.length) fm.tags = data.tags;
  const out = convertMarkdown(stripFirstH1(body), f);
  write(path.join(ROOT, 'src/content/docs', fm.slug + (path.basename(f) === 'index.md' ? '/index' : '') + '.md'), withFrontmatter(fm, out));
  stats.docs++;
}

// Sidebar from the .nav.yml files.
function navItems(dir) {
  const navFile = path.join(dir, '.nav.yml');
  const entries = fs.existsSync(navFile) ? (yaml.load(read(navFile))?.nav ?? []) : null;
  if (!entries) {
    return [{ autogenerate: { directory: docSlug(path.join(dir, 'x.md')).replace(/\/x$/, '') } }];
  }
  const items = [];
  for (const e of entries) {
    const [label, target] = typeof e === 'string' ? [null, e] : Object.entries(e)[0];
    if (Array.isArray(target)) {
      items.push({ label, items: target.flatMap((t) => navItems.entry(dir, t)) });
      continue;
    }
    items.push(...navItems.entry(dir, label ? { [label]: target } : target));
  }
  return items;
}
navItems.entry = (dir, e) => {
  const [label, target] = typeof e === 'string' ? [null, e] : Object.entries(e)[0];
  if (typeof target === 'string' && target.includes('*')) {
    // Glob entries ("*", "step-*.md", "configs/*"): expand in alphabetical order.
    const [sub, pattern] = target.includes('/') ? [target.slice(0, target.lastIndexOf('/')), target.slice(target.lastIndexOf('/') + 1)] : ['.', target];
    const base = path.resolve(dir, sub);
    const re = new RegExp('^' + pattern.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$');
    const listed = new Set((yaml.load(fs.existsSync(path.join(dir, '.nav.yml')) ? read(path.join(dir, '.nav.yml')) : 'nav: []')?.nav ?? [])
      .map((x) => (typeof x === 'string' ? x : Object.values(x)[0])).filter((x) => typeof x === 'string' && !x.includes('*'))
      .map((x) => path.resolve(dir, x)));
    const found = fs.existsSync(base) ? fs.readdirSync(base).filter((n) => !n.startsWith('.') && re.test(n)).sort() : [];
    const expanded = found.map((n) => path.join(base, n)).filter((abs) => !listed.has(abs) && (abs.endsWith('.md') || fs.statSync(abs).isDirectory()));
    const items = expanded.flatMap((abs) => navItems.entry(dir, path.relative(dir, abs)));
    return label ? [{ label, items }] : items;
  }
  if (Array.isArray(target)) return [{ label, items: target.flatMap((t) => navItems.entry(dir, t)) }];
  const abs = path.resolve(dir, String(target));
  if (String(target).endsWith('.md')) {
    if (!fs.existsSync(abs)) { warn(`Nav entry missing: ${target}`); return []; }
    const { data, body } = splitFrontmatter(read(abs));
    if (data.draft) return [];
    return [{ label: label ?? extractTitle(body) ?? data.title ?? path.basename(abs, '.md'), slug: docSlug(abs) }];
  }
  if (fs.existsSync(abs) && fs.statSync(abs).isDirectory()) {
    const name = label ?? path.basename(abs);
    return [{ label: name, collapsed: true, items: navItems(abs) }];
  }
  warn(`Nav entry not found: ${target} in ${path.relative(DOCS, dir)}`);
  return [];
};
write(path.join(ROOT, 'src/data/generated/sidebar.json'), JSON.stringify(navItems(DOC_SRC), null, 2));

// ---------------------------------------------------------------------------
// 3. News, events and maintenance posts
// ---------------------------------------------------------------------------

const imagePath = (v, fromFile) => {
  if (!v) return undefined;
  const s = String(v);
  if (/^https?:/.test(s)) return s;
  const clean = s.replace(/^\//, '');
  if (clean.startsWith('blog/')) {
    const abs = path.join(DOCS, 'blog/posts', clean.replace(/^blog\//, ''));
    if (fs.existsSync(abs)) { const url = assetUrl(abs); copy(abs, path.join(ROOT, 'public', url.slice(1))); return url; }
  }
  if (clean.startsWith('assets/')) return '/' + clean;
  const abs = path.resolve(path.dirname(fromFile), s);
  if (fs.existsSync(abs)) return resolveLink(s, fromFile);
  warn(`Image not found: ${s} (${path.relative(DOCS, fromFile)})`);
  return undefined;
};

// Starlight asides only work inside the docs; everywhere else use a plain Markdown quote.
const flatAsides = (t) => t.replace(/^:{3,}\w+(?:\[([^\]]*)\])?\n([\s\S]*?)\n:{3,}$/gm, (_, title, body) =>
  [title ? `**${title}**` : null, title ? '' : null, ...body.split('\n')].filter((l) => l !== null).map((l) => ('> ' + l).trimEnd()).join('\n'));
// Embedded players load third parties without consent, so they become plain links.
const noEmbeds = (t) => t.replace(/\s*<iframe[^>]*youtube\.com\/embed\/([\w-]+)[^>]*><\/iframe>/g, '\n\n[Watch the video on YouTube](https://www.youtube.com/watch?v=$1)');
const clip = (t, n) => (t.length <= n ? t : t.slice(0, t.lastIndexOf(' ', n)).replace(/[,;:\s]+$/, '') + '…');
const plain = (md) => md.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
  .replace(/<[^>]+>/g, '').replace(/[*_`>#]/g, '').replace(/\{[^}]*\}/g, '').replace(/\s+/g, ' ').trim();

for (const [f, { data, body, title, slug }] of postMeta) {
  if (data.draft) continue;
  const folder = path.relative(POST_SRC, f).split(path.sep)[0];         // news | events | maintenance
  const type = data.type ?? (folder === 'events' ? 'event' : folder === 'maintenance' ? 'maintenance' : 'news');
  const [lead, ...rest] = stripFirstH1(body).split(/<!--\s*more\s*-->/);
  const date = data.date?.created ?? data.date;
  const fm = {
    title, slug, type,
    date: toDay(date instanceof Date ? date : new Date(date)),
    summary: clip(plain(convertMarkdown(lead, f)).replace(/:{3,}\w*(\[[^\]]*\])?\s*/g, ''), 320),
  };
  const img = imagePath(data.image, f);
  if (img) fm.image = img;
  const hero = imagePath(data.hero?.backdrop, f);
  if (hero) fm.cover = hero;
  if (data.categories?.length) fm.categories = data.categories;
  if (data.authors?.length) fm.authors = data.authors;
  if (data.source?.title) fm.source = data.source;
  for (const k of ['start', 'end', 'location', 'price', 'speakers', 'sponsors', 'scheme']) if (data[k] !== undefined) fm[k] = deepIso(data[k]);
  if (data.schedule) fm.schedule = deepIso(data.schedule);
  const reg = data.registration?.options?.[0] ?? data.actions?.[0];
  if (reg && (data.registration?.enabled ?? true)) fm.registration = { title: reg.title, url: reg.url };
  if (data.banner?.enabled) fm.banner = { enabled: true, ...(data.banner.message ? { message: data.banner.message } : {}) };
  if (type === 'news') fm.linkedin = { publish: false, summary: '' };
  const out = noEmbeds(flatAsides(convertMarkdown([lead, ...rest].join('\n\n'), f)));
  const dir = { news: 'articles', event: 'events', maintenance: 'maintenance' }[type] ?? 'articles';
  write(path.join(ROOT, 'src/content/news', dir, slug + '.md'), withFrontmatter(fm, out));
  stats.posts++;
}

// ---------------------------------------------------------------------------
// 4. Long-form pages and structured data
// ---------------------------------------------------------------------------

{
  const f = path.join(DOCS, 'spike-1/index.md');
  const { data, body } = splitFrontmatter(read(f));
  write(path.join(ROOT, 'src/content/pages/spike-1.md'),
    withFrontmatter({ title: extractTitle(body) ?? data.title ?? 'Spike-1' }, flatAsides(convertMarkdown(stripFirstH1(body), f))));
}

{
  const f = path.join(DOCS, 'expertise.md');
  const { body } = splitFrontmatter(read(f));
  write(path.join(ROOT, 'src/content/pages/expertise.md'), withFrontmatter({ title: 'Expertise' }, flatAsides(convertMarkdown(stripFirstH1(body), f))));
  const h = path.join(DOCS, 'hpc-school.md');
  const school = splitFrontmatter(read(h)).body.split(/^##\s+Past Keynotes/m)[0];
  const [status, about] = stripFirstH1(school).split(/^#\s+About HPC Schools\s*$/m);
  write(path.join(ROOT, 'src/content/pages/hpc-school.md'), withFrontmatter({ title: 'HPC School' }, about.trim()));
  write(path.join(ROOT, 'src/data/generated/school-status.json'), JSON.stringify(status.trim()));
}

// Authors / speakers / sponsors (blog + knowledge base author lists).
const authors = {};
for (const p of ['blog/.authors.yml', 'documentation/kb/.authors.yml']) {
  const file = path.join(DOCS, p);
  if (!fs.existsSync(file)) continue;
  for (const [id, a] of Object.entries(yaml.load(read(file))?.authors ?? {})) {
    authors[id] ??= { name: a.name, description: a.description ?? '', avatar: a.avatar ?? '', url: a.url ?? '' };
  }
}
write(path.join(ROOT, 'src/data/generated/authors.json'), JSON.stringify(authors, null, 2));

// Press coverage.
{
  const { data } = splitFrontmatter(read(path.join(DOCS, 'media.md')));
  const coverage = (data.coverage ?? []).map((c) => ({
    ...c,
    logo: c.logo ? '/' + c.logo.replace(/^\//, '') : undefined,
    url: /^https?:/.test(c.url) ? c.url : '/' + c.url.replace(/^\//, ''),
  }));
  write(path.join(ROOT, 'src/data/generated/media.json'), JSON.stringify(coverage, null, 2));
}

// Team (from the Contact page cards).
{
  const text = read(path.join(DOCS, 'contact.md'));
  const team = [];
  let group = 'Supercomputing Center';
  const blocks = text.split(/(?=^###\s|<div class="team__member")/m);
  for (const b of blocks) {
    const h = b.match(/^###\s+(.+)$/m);
    if (h && !b.includes('team__member')) { group = h[1].trim(); continue; }
    if (h) group = h[1].trim();
    const name = b.match(/class="team__name[^"]*"[^>]*>([^<]+)</);
    if (!name) continue;
    team.push({
      name: name[1].trim(),
      role: (b.match(/class="team__role">([^<]+)</) ?? [])[1]?.trim() ?? '',
      photo: '/' + ((b.match(/!\[[^\]]*\]\(([^)]+)\)/) ?? [])[1] ?? '').replace(/^\//, ''),
      linkedin: (b.match(/href="(https:\/\/www\.linkedin\.com[^"]+)"/) ?? [])[1] ?? '',
      group,
    });
  }
  write(path.join(ROOT, 'src/data/generated/team.json'), JSON.stringify(team, null, 2));
}

// HPC School keynote speakers.
{
  const text = read(path.join(DOCS, 'hpc-school-keynote-speakers.inc'));
  const editions = [];
  for (const sec of text.split(/^###\s+/m).slice(1)) {
    const [heading, ...restLines] = sec.split('\n');
    const rest = restLines.join('\n');
    const speakers = [];
    for (const fig of rest.split(/<figure/).slice(1)) {
      const img = fig.match(/!\[([^\]]*)\]\(([^)]+)\)/);
      const cap = fig.match(/<figcaption>([\s\S]*?)<\/figcaption>/)?.[1] ?? '';
      const link = cap.match(/\[([^\]]+)\]\(([^)]+)\)/);
      const talk = fig.match(/<p[^>]*>\s*([\s\S]*?)\s*<\/p>/)?.[1]?.trim();
      speakers.push({
        name: (link ? cap.replace(link[0], link[1]) : cap).replace(/\{[^}]*\}/g, '').trim(),
        url: link?.[2] ?? '',
        image: img ? '/' + img[2].replace(/^\//, '') : '',
        logo: img ? /\/(logo|sponsor)\//.test(img[2]) : false,
        talk: talk ?? '',
        date: fig.match(/<small>([^<]+)<\/small>/)?.[1]?.trim() ?? '',
      });
    }
    editions.push({ edition: heading.trim(), speakers });
  }
  write(path.join(ROOT, 'src/data/generated/keynotes.json'), JSON.stringify(editions, null, 2));
}

// ---------------------------------------------------------------------------

console.log(`Migrated ${stats.docs} doc pages, ${stats.posts} posts, ${stats.assets} files from ${SRC}`);
if (stats.warnings.length) {
  console.log(`\n${stats.warnings.length} warnings:`);
  for (const w of [...new Set(stats.warnings)]) console.log('  - ' + w);
}
