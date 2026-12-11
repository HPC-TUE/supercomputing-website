// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import docsRedirects from './src/data/generated/docs-redirects.json' with { type: 'json' };

// The Umbrella HPC documentation is maintained at docs.hpc.tue.nl.
const DOCS = 'https://docs.hpc.tue.nl';

export default defineConfig({
  site: 'https://supercomputing.tue.nl',
  devToolbar: { enabled: false },
  // Old addresses keep working: /documentation goes to the live docs site,
  // and the MkDocs-era aliases point at their new locations.
  redirects: {
    ...docsRedirects,
    '/documentation': `${DOCS}/`,
    '/documentation/introduction': `${DOCS}/`,
    '/documentation/departments/MCS': `${DOCS}/departments/MCS/`,
    '/documentation/departments/MCS/gpu': `${DOCS}/departments/MCS/gpu/`,
    '/documentation/departments/MCS/hpc': `${DOCS}/departments/MCS/hpc/`,
    '/documentation/departments/MCS/mastodont': `${DOCS}/departments/MCS/mastodont/`,
    '/documentation/departments/MCS/virtual_machines': `${DOCS}/departments/MCS/virtual_machines/`,
    '/documentation/kb/umbrella/1': `${DOCS}/kb/umbrella/1/`,
    '/documentation/kb/jupyter/4': `${DOCS}/kb/jupyter/4/`,
    '/documentation/kb/abaqus/5': `${DOCS}/kb/abaqus/5/`,
    '/documentation/kb/slurm/6': `${DOCS}/kb/slurm/6/`,
    '/documentation/kb/slurm/7': `${DOCS}/kb/slurm/7/`,
    '/documentation/kb/software/8': `${DOCS}/kb/software/8/`,
    '/documentation/kb/software/9': `${DOCS}/kb/software/9/`,
    ...Object.fromEntries(['software', 'umbrella', 'slurm', 'account', 'abaqus', 'jupyter']
      .map((c) => [`/documentation/kb/category/${c}`, `${DOCS}/kb/`])),
    '/events': '/blog/',
    ...Object.fromEntries(['2023', '2024', '2025', '2026'].map((y) => [`/blog/archive/${y}`, '/blog/'])),
    ...Object.fromEntries(['workshop', 'hpc-school', 'umbrella', 'training']
      .map((c) => [`/blog/category/${c}`, '/blog/'])),
    ...Object.fromEntries(['2', '3', '4'].map((n) => [`/blog/page/${n}`, '/blog/'])),
  },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [
    sitemap({
      filter: (page) => !/\/(admin|404)\b/.test(page) && !/\/documentation(\/|$)/.test(page),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    ssr: { external: ['@resvg/resvg-js'] },
    optimizeDeps: { exclude: ['@resvg/resvg-js'] },
  },
});
