# Deploying to Cloudflare

The site is static (`dist/`). It deploys as Workers static assets, configured in `wrangler.jsonc`, with no Astro adapter. Do not run `astro add cloudflare`.

Without `wrangler.jsonc`, `npx wrangler deploy` runs its auto-setup in CI, installs the adapter and builds into `.cloudflare/` instead of `dist/`. That breaks `check:dist`.

## Project settings

| Setting | Value |
| --- | --- |
| Build command | `pnpm build` |
| Deploy command | `npx wrangler deploy` |
| Output directory | `dist` (set in `wrangler.jsonc`) |
| Node | `22`, read from `.node-version` |
| pnpm | read from `packageManager` in `package.json` |
| Environment variable | `SITE_URL=https://your-domain` (no trailing slash) |

`SITE_URL` feeds `site` in `astro.config.mjs`, so canonicals, the sitemap, `robots.txt` and the og:image URL all use it. When `CF_PAGES` or `WORKERS_CI` is set, `pnpm build` fails if the canonical still points at `localhost`.

Set `SITE_URL` as a Production variable. For Preview deployments, either set it to the preview URL or leave it unset and accept `localhost` canonicals (the build guard will fail, so set it).

The changelog page reads `CHANGELOG.md` from the `dundie` repo during the build, so redeploy after changing that file.

## Files Cloudflare reads

- `public/_headers`: security headers, plus `immutable` caching for hashed `/_astro/*` files. The CSP keeps `'unsafe-inline'` because Astro inlines the stylesheet and small scripts.
- `public/_redirects`: one rule per line, `/old /new 301`.

## After the first deploy

1. Open `/robots.txt` and `/sitemap-index.xml` and check the host in them.
2. Submit `/sitemap-index.xml` in Google Search Console and Bing Webmaster Tools.
3. Re-scrape the og:image in a link debugger (cards are cached).
4. Redirect `www` to the apex, or the reverse, with a Cloudflare redirect rule. Only one host should be canonical.
5. Run `pnpm exec lighthouse https://your-domain/` against the live site.
