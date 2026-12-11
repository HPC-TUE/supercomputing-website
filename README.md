# TU/e Supercomputing Center website

The new website for the TU/e Supercomputing Center (SCC): the portal (home, platforms, expertise, training, news, contact). The Umbrella HPC documentation is maintained separately at [docs.hpc.tue.nl](https://docs.hpc.tue.nl/); this site links and redirects to it.

**Status: live.** The site is published at `https://supercomputing.tue.nl` (GitHub Pages, repository `HPC-TUE/supercomputing-website`). See [Publishing](#publishing) to put changes online.

---

## Contents

- [Tech stack](#tech-stack)
- [Running it on your computer](#running-it-on-your-computer)
- [Project layout](#project-layout)
- [Adding and changing content](#adding-and-changing-content)
  - [With the website editor (no code)](#with-the-website-editor-no-code)
  - [News articles, events and maintenance](#news-articles-events-and-maintenance)
  - [Team members](#team-members)
  - [Documentation links](#documentation-links)
  - [Other content](#other-content)
  - [Images](#images)
- [Publishing](#publishing)
- [Things to know](#things-to-know)

---

## Tech stack

| Part | What it is | Why |
|---|---|---|
| [Astro 7](https://docs.astro.build) | Static site generator | Builds plain HTML, CSS and a little JavaScript. No server or database is needed. |
| [Tailwind CSS 4](https://tailwindcss.com) | Styling | Utility classes in the pages. Design tokens and shared styles are in `src/styles/portal.css`. |
| Markdown | Content | News, events and maintenance windows are `.md` files. |
| [Sveltia CMS](https://sveltiacms.app) | Website editor at `/admin/` | Lets non-technical colleagues edit content in the browser. It saves straight to this GitHub repository. |
| [docs.hpc.tue.nl](https://docs.hpc.tue.nl/) | Umbrella documentation | Maintained in its own repository; the portal links to it and redirects the old `/documentation/...` addresses. |
| sharp, satori, resvg | Images | Optimise photos and generate the social-media preview image for every news item (`/og/<slug>.png`). |
| GitHub Actions + GitHub Pages | Hosting | `.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages. Publishing is currently started by hand (see [Publishing](#publishing)). |

Fonts are self-hosted (`public/fonts/`). Analytics (`public/consent.js`) only runs on `supercomputing.tue.nl` and only after a visitor accepts.

## Running it on your computer

You need [Node.js](https://nodejs.org) 22.12 or newer.

```sh
npm install          # once
npm run dev          # live preview at http://localhost:4321 (updates as you edit)
npm run build        # builds the finished site into dist/
npm run preview      # serves dist/ at http://localhost:4321
```

To show the built site to colleagues on the same network: `npx astro preview --host 0.0.0.0 --port 8080`, then share `http://<your IP>:8080`.

## Project layout

```
.github/workflows/deploy.yml   Build + publish to GitHub Pages
public/                        Files served as-is: images, fonts, favicon
  admin/                       The website editor (index.html + config.yml)
  assets/images/people/        Team photos
  blog/                        Images used in news and events
src/
  content/
    news/articles/             News articles (one .md file each)
    news/events/               Events, HPC Schools, workshops
    news/maintenance/          Maintenance windows
    pages/                     Long text for the Spike-1 and HPC School pages
  data/
    site.ts                    Menu, homepage text, platforms, partners, contact details
    expertise.ts               Topics on the Expertise page
    generated/                 Team, media coverage, keynotes, docs redirects, image list (JSON)
  pages/                       One file per page/route (.astro)
  components/                  Header, footer, cards and other building blocks
  layouts/Portal.astro         Shared layout for all portal pages
  styles/                      portal.css
  content.config.ts            Which fields each kind of content has
scripts/                       One-off tools (see "Things to know")
deploy/security-headers.conf   Headers, only if served from a TU/e web server
```

## Adding and changing content

### With the website editor (no code)

Once the site is on GitHub Pages, editors go to **`https://supercomputing.tue.nl/admin/`** and sign in with GitHub. In the editor they can:

- write, edit and delete **news articles**, **events** (including the programme) and **maintenance windows**
- change the **team** list on the Contact page
- edit the text of the **Spike-1** and **HPC School** pages
- upload **images** by dragging them in

Each save is a commit to `main`. Run the deploy workflow (see [Publishing](#publishing)) to put the change online.

To use the editor, a person needs a GitHub account with write access to this repository (Settings → Collaborators and teams). Signing in also needs one-time setup; see [Publishing](#publishing).

**On your own computer:** run `npm run dev`, open `http://localhost:4321/admin/index.html` in Chrome or Edge, click **Work with Local Repository** and pick this project's folder. Changes are saved to the files on disk; commit and push them as usual.

The editor's fields are defined in `public/admin/config.yml`. If you add a field to a kind of content, add it both there and in `src/content.config.ts`.

### News articles, events and maintenance

Without the editor, add a Markdown file to the right folder. The file name becomes the web address.

**News article:** `src/content/news/articles/my-news.md` → `/blog/<year>/my-news/`

```md
---
title: Spike-1 is now open to all researchers
type: news
date: 2026-11-05
summary: One or two sentences shown on cards and in previews.
image: /blog/news/2026/spike-open.jpg
---

The article text, in Markdown.
```

Optional: `cover` (wide header image), `authors` (IDs from `src/data/generated/authors.json`), `categories`, `source: { title, url }` when the story first appeared elsewhere.

**Event:** `src/content/news/events/<name>.md`, with `type: event` and also:

```md
start: 2026-12-01T09:00
end: 2026-12-01T17:00
location: Neuron 0.354
categories: [Workshop]
registration: { title: Register, url: https://... }
```

HPC Schools can also have `speakers`, `sponsors`, `scheme: autumn | spring` and a `schedule` (programme); copy an existing HPC School file as a starting point.

**Maintenance window:** `src/content/news/maintenance/<name>.md`, with `type: maintenance`, `start` and `end`.

Every field is listed in `src/content.config.ts`. The build stops with a clear message if a required field is missing.

### Team members

Edit `src/data/generated/team.json` (or use **Team** in the editor). Each person:

```json
{
  "name": "Full Name",
  "role": "Machine Learning Engineer",
  "photo": "/assets/images/people/f.name.webp",
  "linkedin": "https://www.linkedin.com/in/...",
  "group": "Supercomputing Center"
}
```

`group` is `Supercomputing Center` or `Supercomputing Brabant`. Put a square photo (about 200×200, WebP) in `public/assets/images/people/`. Without a photo the card shows the person's initials. The order in the file is the order on the page.

### Documentation links

The Umbrella documentation is maintained at [docs.hpc.tue.nl](https://docs.hpc.tue.nl/), in its own repository. It is deliberately not copied into this site; links in the portal go straight there.

Old `/documentation/...` addresses are redirected to the matching page on docs.hpc.tue.nl:

- `src/data/generated/docs-redirects.json` maps every former page.
- `astro.config.mjs` adds the MkDocs-era aliases (for example `/documentation/introduction`).

If a documentation page is renamed or removed, update or add an entry there so old bookmarks keep working.

### Other content

These are edited in code; the files are short and commented.

| What | Where |
|---|---|
| Menu, homepage text, numbers, "How we can help", platform steps, partner logos, contact details | `src/data/site.ts` |
| Expertise page topics | `src/data/expertise.ts` |
| "In the media" coverage | `src/data/generated/media.json` (`featured: true` puts it on the homepage) |
| HPC School keynotes and the status line | `src/data/generated/keynotes.json`, `school-status.json` |
| Page layouts | `src/pages/*.astro` |

### Images

- Put images in `public/` (news and events in `public/blog/...`, the editor uploads to `public/blog/uploads/`) and refer to them from `/`, e.g. `/blog/news/2026/photo.jpg`.
- Keep photos under about 1,600 px wide. `node scripts/compress-public.mjs` shrinks large PNG/JPG files in place.
- `node scripts/optimize-assets.mjs` makes WebP versions used on cards (`src/data/generated/images.json`). New images work without it; they just aren't optimised.

## Publishing

The site is live at `https://supercomputing.tue.nl`. `.github/workflows/deploy.yml` builds it and publishes it to GitHub Pages; Pages is set to **GitHub Actions** with the custom domain `supercomputing.tue.nl` and **Enforce HTTPS**. If the repository is renamed or moved, update `backend.repo` in `public/admin/config.yml`.

The workflow currently runs **by hand**: Actions → Deploy website → Run workflow. That also publishes changes made by others and in the website editor. To publish every change to `main` automatically, including editor saves, add the push trigger:

```yaml
on:
  push:
    branches: [main]
  workflow_dispatch:
```

The repository variable `PUBLIC_SITE_LIVE=1` is set. Production builds therefore allow search engines in and generate a `robots.txt` with the sitemap. Without it, a build is `noindex` and disallows everything, which is useful for previews.

**Editor sign-in.** "Sign in with GitHub" needs a small, free sign-in helper, set up once: deploy [Sveltia CMS Authenticator](https://github.com/sveltia/sveltia-cms-auth) to Cloudflare Workers, register a GitHub OAuth app whose callback URL is `<worker URL>/callback`, and set `backend.base_url` in `public/admin/config.yml` to the worker URL. Until then, editors can choose "Sign in using access token" with a fine-grained GitHub token (Contents: read and write, this repository only).

## Things to know

- `scripts/migrate-from-mkdocs.mjs` and `scripts/import-live.sh` imported the content from the old MkDocs site. **Do not run them again** unless you mean to: they overwrite `src/content/` and `src/data/generated/`, including changes made since (such as new team members).
- The editor writes dates without quotes and may reorder fields in a file. That is expected and harmless.
- The "Publish to LinkedIn" fields in older articles are no longer used.
- The menu on very short phone screens (iPhone SE, landscape) does not scroll yet, and some footer links are small tap targets.
- Logos: check that permission to show the NVIDIA and MDCS logos is in place.
