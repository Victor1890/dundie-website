import { defineConfig } from "@playwright/test";

// Runs against a production build served by `astro preview`.
export default defineConfig({
  testDir: "e2e",
  use: { baseURL: "http://localhost:4321" },
  webServer: {
    command: "pnpm build && pnpm preview --ignore-lock",
    url: "http://localhost:4321",
    reuseExistingServer: !process.env.CI,
  },
});
