// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { siteValidation } from './src/integrations/site.ts';
import { socialImages } from './src/integrations/social-images.ts';
import { createIndexing } from './src/integrations/indexing.ts';

const indexing = createIndexing();

// https://astro.build/config
export default defineConfig({
  // Production origin; override it for one build with --site.
  site: 'https://blog.adrianmont.es',
  // Add base only when deploying under a subpath.
  // Page URLs end in a slash, matching directory output on static hosts.
  trailingSlash: 'always',
  integrations: [
    siteValidation(),
    indexing.collect,
    socialImages(),
    sitemap({ filter: indexing.filter, customPages: indexing.sitemapPages }),
    indexing.finalize,
  ],
});
