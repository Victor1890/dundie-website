// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from "@tailwindcss/vite"

// https://astro.build/config
export default defineConfig({
  // Production URL comes from SITE_URL at build time (set it in the Cloudflare project).
  site: process.env.SITE_URL ?? 'http://localhost:4321',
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
