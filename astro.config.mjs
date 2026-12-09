// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import sidebar from './src/data/generated/sidebar.json' with { type: 'json' };

export default defineConfig({
  site: 'https://supercomputing.tue.nl',
  devToolbar: { enabled: false },
  // Old addresses from the MkDocs site, so existing links and bookmarks keep working.
  redirects: {
    '/umbrella': '/platforms/',
    '/events': '/blog/',
    '/documentation/introduction': '/documentation/',
    '/documentation/departments/MCS': '/documentation/departments/mcs/',
    '/documentation/departments/MCS/gpu': '/documentation/departments/mcs/gpu/',
    '/documentation/departments/MCS/hpc': '/documentation/departments/mcs/hpc/',
    '/documentation/departments/MCS/mastodont': '/documentation/departments/mcs/mastodont/',
    '/documentation/departments/MCS/virtual_machines': '/documentation/departments/mcs/virtual_machines/',
    '/documentation/kb/umbrella/1': '/documentation/kb/articles/umbrella/1-resolving-login-issues/',
    '/documentation/kb/jupyter/4': '/documentation/kb/articles/umbrella/4-jupyterlab-extension/',
    '/documentation/kb/abaqus/5': '/documentation/kb/articles/umbrella/5-abaqus-licensing/',
    '/documentation/kb/slurm/6': '/documentation/kb/articles/umbrella/6-memory-requirement/',
    '/documentation/kb/slurm/7': '/documentation/kb/articles/umbrella/7-job-runtime/',
    '/documentation/kb/software/8': '/documentation/kb/articles/umbrella/8-how-to-install-software/',
    '/documentation/kb/software/9': '/documentation/kb/articles/umbrella/9-removal-of-old-modules/',
    ...Object.fromEntries(['software', 'umbrella', 'slurm', 'account', 'abaqus', 'jupyter']
      .map((c) => [`/documentation/kb/category/${c}`, '/documentation/kb/'])),
    ...Object.fromEntries(['2023', '2024', '2025', '2026'].map((y) => [`/blog/archive/${y}`, '/blog/'])),
    ...Object.fromEntries(['workshop', 'hpc-school', 'umbrella', 'training']
      .map((c) => [`/blog/category/${c}`, '/blog/'])),
    ...Object.fromEntries(['2', '3', '4'].map((n) => [`/blog/page/${n}`, '/blog/'])),
  },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [
    sitemap({ filter: (page) => !/\/(admin|404)\b/.test(page) }),
    starlight({
      title: 'Supercomputing Center',
      // The docs open in the portal's dark theme; the theme switch still works.
      description: 'TU/e Supercomputing Center: consulting, training and computing power for research.',
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://supercomputing.tue.nl/brand/og-default.jpg' } },
        { tag: 'script', attrs: { src: '/consent.js', defer: true } },
        { tag: 'script', content: "try { localStorage.getItem('starlight-theme') || localStorage.setItem('starlight-theme', 'dark'); } catch {}" },
      ],
      logo: { src: './src/assets/brand/logo.svg', replacesTitle: false },
      favicon: '/favicon.ico',
      customCss: ['./src/styles/starlight.css'],
      components: {
        Header: './src/components/docs/DocsHeader.astro',
        Footer: './src/components/docs/DocsFooter.astro',
        Banner: './src/components/docs/DocsBanner.astro',
      },
      pagination: true,
      disable404Route: true,
      sidebar: [
        ...sidebar,
        { label: 'Spike-1 documentation', link: 'https://docs.spike.tue.nl', attrs: { target: '_blank' } },
      ],
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    ssr: { external: ['@resvg/resvg-js'] },
    optimizeDeps: { exclude: ['@resvg/resvg-js'] },
  },
});
