// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from "@tailwindcss/vite"

// https://astro.build/config
export default defineConfig({
  site: "https://dundie.victorrosario.dev",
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
