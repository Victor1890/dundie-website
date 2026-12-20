# Deployment headers

The host is not chosen yet, so no `_headers` file ships. When it is, add these.

| Path | Header | Why |
| --- | --- | --- |
| `/_astro/*` | `Cache-Control: public, max-age=31536000, immutable` | Filenames are content-hashed. |
| `/*.png`, `/*.svg`, `/*.ico` | `Cache-Control: public, max-age=86400` | Icons and logos are not hashed. |
| `/*` | `X-Content-Type-Options: nosniff` | Blocks MIME sniffing. |
| `/*` | `Referrer-Policy: strict-origin-when-cross-origin` | Limits referrer leakage. |
| `/*` | `Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; base-uri 'self'; frame-ancestors 'none'` | Astro inlines CSS and small scripts, so `'unsafe-inline'` is needed unless hashes are generated. |

Serve over HTTPS, enable Brotli, and redirect `www` to the apex (or the reverse) so only one host is canonical.

## Before launch

- Set `site` in `astro.config.mjs`, `site.url` in `src/data/site.ts` and the `Sitemap:` line in `public/robots.txt` to the real domain.
