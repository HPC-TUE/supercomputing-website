// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import react from '@astrojs/react';
import node from '@astrojs/node';
import keystatic from '@keystatic/astro';
import tailwindcss from '@tailwindcss/vite';
import sidebar from './src/data/generated/sidebar.json' with { type: 'json' };

// Local prototype: everything is served from this machine (`npm run dev` / `npm run preview`).
export default defineConfig({
  site: 'http://localhost:4321',
  devToolbar: { enabled: false },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  adapter: node({ mode: 'standalone' }),
  integrations: [
    react(),
    keystatic(),
    starlight({
      title: 'Supercomputing Center',
      // The docs open in the portal's dark theme; the theme switch still works.
      head: [{ tag: 'script', content: "try { localStorage.getItem('starlight-theme') || localStorage.setItem('starlight-theme', 'dark'); } catch {}" }],
      logo: { src: './src/assets/brand/logo.svg', replacesTitle: false },
      favicon: '/favicon.ico',
      customCss: ['./src/styles/starlight.css'],
      components: {
        Header: './src/components/docs/DocsHeader.astro',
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
