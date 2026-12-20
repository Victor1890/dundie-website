# Contributing

Where each change goes:

- Text, lists, SEO copy: `src/data/`
- New section: `src/components/`
- New URL: `src/pages/`
- Logic with no markup: `src/lib/`

## Add a page

1. Add its entry to `src/data/pages.ts` (title, description inside the limits in `src/lib/seo.ts`).
2. Create `src/pages/<name>.astro`, wrap it in `Layout` with the entry's props.
3. Reuse existing components; add one only if none fits.
4. Link to it from `src/data/navigation.ts` or another page.
5. Run `pnpm check && pnpm test && pnpm build && pnpm check:dist`.

## Tests that guard rules

- `tests/seo.test.ts`: title and description limits, unique paths.
- `tests/redirects.test.ts`: every redirect in `public/_redirects` targets a live page.
- `scripts/check-dist.mjs`: built pages have one title, description, canonical, one `h1`, and sit in the sitemap.
