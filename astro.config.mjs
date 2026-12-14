import { defineConfig } from 'astro/config';

// SITE and BASE are set by the deploy workflow. Locally the site serves from "/".
export default defineConfig({
  site: process.env.SITE ?? 'https://agavitalis.github.io',
  base: process.env.BASE ?? '/',
});
