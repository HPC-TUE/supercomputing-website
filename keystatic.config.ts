import { config, collection, fields } from '@keystatic/core';

/**
 * Keystatic: a visual, Notion-like editor for the newsroom. Runs locally at /keystatic and writes
 * plain Markdown files into src/content/news — no Git or Markdown knowledge needed to publish.
 *
 * `fields.ignored()` keeps structured data (event schedules, speakers, sponsors) intact when an
 * entry is edited in the UI, so nothing is lost even where the editor does not expose a field yet.
 */
const linkedin = fields.object(
  {
    publish: fields.checkbox({
      label: 'Publish to LinkedIn',
      description: 'When the article is published, share it on the Supercomputing Center LinkedIn page (see LinkedIn dashboard).',
    }),
    summary: fields.text({
      label: 'LinkedIn post text',
      description: 'The hook and hashtags for LinkedIn (max. 3,000 characters). The article link is added automatically.',
      multiline: true,
      validation: { length: { max: 3000 } },
    }),
  },
  { label: 'LinkedIn' },
);

const common = {
  title: fields.slug({ name: { label: 'Title', validation: { length: { min: 4 } } }, slug: { label: 'URL', description: 'Used in the address: /news/<url>/' } }),
  date: fields.date({ label: 'Publication date', defaultValue: { kind: 'today' }, validation: { isRequired: true } }),
  summary: fields.text({ label: 'Summary', description: 'One or two sentences shown on cards and in previews.', multiline: true }),
  image: fields.text({ label: 'Card image', description: 'Path of an image in /public, e.g. /blog/news/2026/photo.jpg' }),
  categories: fields.array(fields.text({ label: 'Category' }), { label: 'Categories', itemLabel: (p) => p.value }),
  // The site reads `slug` from front matter (falls back to the file name); keep it as-is.
  slug: fields.ignored(),
};

export default config({
  storage: { kind: 'local' },
  ui: {
    brand: { name: 'TU/e SCC Newsroom' },
    navigation: { Newsroom: ['articles', 'events', 'maintenance'] },
  },
  collections: {
    articles: collection({
      label: 'News articles',
      path: 'src/content/news/articles/*',
      slugField: 'title',
      format: { contentField: 'content' },
      entryLayout: 'content',
      columns: ['title', 'date'],
      schema: {
        ...common,
        type: fields.select({ label: 'Type', options: [{ label: 'News', value: 'news' }], defaultValue: 'news' }),
        source: fields.ignored(),
        authors: fields.ignored(),
        cover: fields.ignored(),
        linkedin,
        content: fields.markdoc({ label: 'Article', extension: 'md' }),
      },
    }),
    events: collection({
      label: 'Events',
      path: 'src/content/news/events/*',
      slugField: 'title',
      format: { contentField: 'content' },
      entryLayout: 'content',
      columns: ['title', 'date'],
      schema: {
        ...common,
        type: fields.select({ label: 'Type', options: [{ label: 'Event', value: 'event' }], defaultValue: 'event' }),
        start: fields.datetime({ label: 'Starts', validation: { isRequired: true } }),
        end: fields.datetime({ label: 'Ends', validation: { isRequired: true } }),
        location: fields.text({ label: 'Location' }),
        registration: fields.object({ title: fields.text({ label: 'Button text', defaultValue: 'Register' }), url: fields.url({ label: 'Registration link' }) }, { label: 'Registration' }),
        price: fields.ignored(),
        speakers: fields.ignored(),
        sponsors: fields.ignored(),
        schedule: fields.ignored(),
        cover: fields.ignored(),
        scheme: fields.ignored(),
        authors: fields.ignored(),
        content: fields.markdoc({ label: 'Description', extension: 'md' }),
      },
    }),
    maintenance: collection({
      label: 'Maintenance windows',
      path: 'src/content/news/maintenance/*',
      slugField: 'title',
      format: { contentField: 'content' },
      entryLayout: 'content',
      columns: ['title', 'date'],
      schema: {
        ...common,
        type: fields.select({ label: 'Type', options: [{ label: 'Maintenance', value: 'maintenance' }], defaultValue: 'maintenance' }),
        start: fields.datetime({ label: 'Starts', validation: { isRequired: true } }),
        end: fields.datetime({ label: 'Ends', validation: { isRequired: true } }),
        banner: fields.object({ enabled: fields.checkbox({ label: 'Show banner on the documentation' }), message: fields.text({ label: 'Banner text (optional)' }) }, { label: 'Banner' }),
        authors: fields.ignored(),
        cover: fields.ignored(),
        content: fields.markdoc({ label: 'Details', extension: 'md' }),
      },
    }),
  },
});
