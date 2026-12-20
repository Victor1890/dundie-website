// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from "@tailwindcss/vite"

// https://astro.build/config
export default defineConfig({
  // TODO: replace with the production URL. Canonical links and sitemap read it.
  site: 'https://example.com',
  // One small stylesheet: inline it so it never blocks first paint.
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
  vite: {
    plugins: [
      tailwindcss()
    ]
  }
});
