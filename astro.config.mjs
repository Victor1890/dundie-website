// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite"

// https://astro.build/config
export default defineConfig({
  // TODO: replace with the production URL. Canonical links and sitemap read it.
  site: 'https://example.com',
  vite: {
    plugins: [
      tailwindcss()
    ]
  }
});
