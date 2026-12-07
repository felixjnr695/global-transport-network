import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';

// Production domain is not yet confirmed (Business Fact Register F-01 / T-13).
// Set SITE_URL in the deployment environment to emit correct canonical URLs and sitemaps.
const site = process.env.SITE_URL || 'http://localhost:4321';

export default defineConfig({
  site,
  output: 'static',
  build: {
    format: 'directory',
  },
  trailingSlash: 'ignore',
  integrations: [preact(), sitemap()],
  prefetch: {
    prefetchAll: false,
  },
});
