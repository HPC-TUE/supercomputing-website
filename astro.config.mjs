// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import react from '@astrojs/react';
import node from '@astrojs/node';
import keystatic from '@keystatic/astro';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import sidebar from './src/data/generated/sidebar.json' with { type: 'json' };

// The CMS exists during local development only; it is not part of a production build.
const isDev = process.argv.includes('dev');

export default defineConfig({
  site: 'https://supercomputing.tue.nl',
  devToolbar: { enabled: false },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  adapter: node({ mode: 'standalone' }),
  integrations: [
    react(),
    ...(isDev ? [keystatic()] : []),
    sitemap({ filter: (page) => !/\/(admin|keystatic|404)\b/.test(page) }),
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
