import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';

const scheduleItem = z.object({
  title: z.string().optional(),
  description: z.string().optional(),
  start: z.coerce.date().optional(),
  end: z.coerce.date().optional(),
  icon: z.string().optional(),
  location: z.string().optional(),
  speakers: z.array(z.string()).optional(),
}).passthrough();

/** News, events and maintenance windows — one collection, filtered by `type`. */
const news = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdoc}',
    base: './src/content/news',
    generateId: ({ entry, data }) => String(data.slug ?? entry.replace(/^.*\//, '').replace(/\.\w+$/, '')),
  }),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    type: z.enum(['news', 'event', 'maintenance']).default('news'),
    date: z.coerce.date(),
    summary: z.string().default(''),
    image: z.string().optional(),
    cover: z.string().optional(),
    categories: z.array(z.string()).default([]),
    authors: z.array(z.string()).default([]),
    source: z.object({ title: z.string(), url: z.string() }).optional(),
    start: z.coerce.date().optional(),
    end: z.coerce.date().optional(),
    location: z.string().optional(),
    price: z.number().optional(),
    speakers: z.array(z.string()).default([]),
    sponsors: z.array(z.string()).default([]),
    schedule: z.array(scheduleItem.extend({ schedule: z.array(scheduleItem).optional() })).default([]),
    registration: z.object({ title: z.string(), url: z.string() }).optional(),
    banner: z.object({ enabled: z.boolean(), message: z.string().optional() }).optional(),
    // Social syndication (articles only): see src/pages/api/syndicate-linkedin.ts
    linkedin: z.object({ publish: z.boolean().default(false), summary: z.string().default('') }).optional(),
  }),
});

/** Long-form pages that are still authored in Markdown (e.g. the Spike-1 page). */
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({ title: z.string() }),
});

export const collections = {
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
  i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
  news,
  pages,
};
