import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // absolute URLs for share cards, canonical links and the sitemap are built from this
  site: 'https://cohanco.com',
  integrations: [sitemap()],
});
