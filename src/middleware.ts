import { defineMiddleware } from 'astro:middleware';

// Editing and publishing tools exist on a local machine only, never on the public site.
const PRIVATE = /^\/(keystatic|admin|api)(\/|$)/;

export const onRequest = defineMiddleware(async ({ url }, next) => {
  if (import.meta.env.PROD && PRIVATE.test(url.pathname)) return new Response('Not found', { status: 404 });
  return next();
});
