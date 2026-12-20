// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from "@tailwindcss/vite"

// https://astro.build/config
export default defineConfig({
  // TODO: replace with the production URL. Canonical links and sitemap read it.
  site: 'http://localhost:4321',
  server: {
    allowedHosts: true
  },
  // One small stylesheet: inline it so it never blocks first paint.
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
  vite: {
    server: {
      allowedHosts: true
    },
    plugins: [
      tailwindcss()
    ]
  }
});
