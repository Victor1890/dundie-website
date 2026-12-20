# Architecture for Astro landing pages

Dec 19, 2026 · @Victor Rosario

A general architecture for an Astro landing page or small content site. It is based on how real Astro sites are organised: files are grouped by role (pages, components, data, logic), not by domain. There are no modules. Add a rule only when the project is big enough to need it.

## Folder structure

```text
src/
  pages/        routes: one file or folder per URL
  layouts/      the page shell (head, header, footer)
  components/   Astro components, flat
  data/         content and typed data
  lib/          logic with no markup
  styles/       global.css, plus one CSS file per area if needed
  assets/       images, fonts, SVG sprites
  middleware.ts (optional)
public/         files served as they are: favicon, robots.txt, _headers, _redirects
scripts/        tasks that run outside the site: data fetching, checks
tests/          tests of data and logic, and checks of the built site
docs/           longer documentation
```

| Folder | Holds | May import |
| --- | --- | --- |
| `pages/` | Routes and endpoints | `layouts/`, `components/`, `data/`, `lib/` |
| `layouts/` | The shell around every page | `components/`, `data/`, `lib/` |
| `components/` | Reusable blocks of markup | `components/`, `data/`, `lib/`, `assets/` |
| `lib/` | Functions with no markup | `lib/`, `data/` |
| `data/` | Text, lists and settings, with their types | `data/` |

- The direction is one way: pages use components, components use data and lib, and data and lib never import from `components/`, `pages/` or `layouts/`.
- Use the `@/` alias for `src/` (`"paths": { "@/*": ["src/*"] }` in `tsconfig.json`).
- Keep `components/` flat while it is small. Split it into subfolders only when finding a file becomes slow.
- A layout can live in `layouts/` or, in a small site, in `components/`. Pick one place and keep it.

## Pages

- A file in `src/pages/` is a route. `index.astro` is `/`, `pricing.astro` is `/pricing`, `blog/[slug].astro` is `/blog/<slug>`.
- A page loads its data in the frontmatter, wraps its content in the layout, and places components.
- Titles, descriptions and canonical URLs are set per page through the layout props. Never leave the layout’s default.
- Text and lists come from `data/`, not from the markup.
- Dynamic routes (`[slug].astro`) need `getStaticPaths()`. Build the list from the same `data/` file that the rest of the site reads, so a page cannot exist without its data.
- Endpoints (`rss.xml.ts`, `sitemap.xml.ts`, `api/*.ts`) also live in `pages/`.
- Files and folders in `src/pages/` that start with `_` are not routes. Use that prefix for anything that is not a page.
- `404.astro` is part of the site. Create it.
- Redirects are written in one place, `astro.config` or `public/_redirects`, and every target must be a live page. Test that (see Tests).

## Components

- One component, one job: `Hero.astro`, `FeatureGrid.astro`, `Faq.astro`, `Footer.astro`.
- A component receives what it shows through props and slots. It does not fetch data itself.
- Declare `interface Props` in every component that takes props, so `astro check` can verify each use.
- Shared sections that appear on several pages (a pre-footer, a FAQ block) are components, not copies.
- Repeated icons and logos go through one small component or an SVG sprite, not inline copies.
- Client JavaScript is the exception. A component that needs it keeps the script small and next to its markup. Add a `client:*` directive only where interactivity needs it.

## Data and lib

- `data/` holds what the page says: copy, FAQ entries, feature lists, plans, links, SEO text. Plain TypeScript exports, or JSON with a `.ts` file that types it.
- Generated files (`*.json` from a script) sit in `data/`, next to the `.ts` file that reads them. Edit the script, not the JSON.
- `lib/` holds logic: building titles and descriptions, formatting, grouping, filtering, URL helpers. A function in `lib/` takes values and returns values, so it is easy to test.
- Logic that a page repeats moves to `lib/`. Text that a page repeats moves to `data/`.
- Limits that matter to SEO (title and description length, for example) live as constants in one `lib/` file, and the tests read the same constants.

## Tests

A landing page has little logic. The risks are different: a broken link, a missing title, a redirect that ends in a 404, data that does not match what a page expects. Test those first.

| What | Where | Examples |
| --- | --- | --- |
| Data and logic | `tests/*.test.ts`, one file per area, importing from `../src/data` and `../src/lib` | Title and description builders, grouping, URL helpers |
| Data integrity | A test or a script run in CI | Every entry has the fields its page needs, slugs are unique, every image file exists |
| Redirects | `tests/redirects.test.ts` | Every redirect target is a current page, so none ends in a 404 or a second hop |
| The built site | A test or script that reads `dist/` after `astro build` | One title per page, a description, a canonical link, one `h1`, titles and descriptions inside their length limits, no duplicates, sitemap lists the pages |
| Key flows | `e2e/` with Playwright, against `astro preview` | The contact or signup form works, the main navigation reaches every page, the mobile menu opens |

- **Test it:** anything with a rule or a limit, anything that builds a URL, title or description, and the flows that bring leads.
- **Skip it:** copy, styles, and components that only lay out their props.
- Tests of data and logic import real files from `src/`. They need no mocks, because `data/` and `lib/` have no markup and no side effects.
- A site check can also run against a live URL after deployment, to confirm that the published pages match the build.

### Tools

- **Vitest** for `tests/`. In an Astro project, configure it with `getViteConfig` from `astro/config`, so tests load the project’s Vite settings. Add `"test": "vitest run"`.
- **Playwright** for flows. Run it against a production build served by `astro preview`, as the Astro documentation recommends, not against `astro dev`.
- **Astro Container API** (`experimental_AstroContainer` from `astro/container`) to render one component to a string in a test. Astro documents it as experimental, so use it for a few components, behind one test helper.
- **`astro check`** for types in `.astro` files. Run it in CI.

```ts
// vitest.config.ts
/// <reference types="vitest/config" />
import { getViteConfig } from "astro/config";

export default getViteConfig({
  test: { include: ["tests/**/*.test.ts"] },
});
```

```ts
// tests/seo.test.ts
import { expect, it } from "vitest";
import { pages } from "../src/data/pages";
import { TITLE_MAX, DESCRIPTION_MAX } from "../src/lib/seo";

it("every page has a title and description inside the limits", () => {
  for (const page of pages) {
    expect(page.title.length, page.path).toBeLessThanOrEqual(TITLE_MAX);
    expect(page.description.length, page.path).toBeLessThanOrEqual(DESCRIPTION_MAX);
  }
});
```

### CI order

Run, and stop at the first failure: `astro check`, `vitest run`, `astro build`, the site check on `dist/`, then the Playwright flows.

## Docs

Docs record what the code cannot say: how to run the site, how to change it, and why it is built this way.

| File | Holds |
| --- | --- |
| `README.md` | What the site is, the commands (install, dev, build, test, deploy) and the names of environment variables, never their values |
| `CONTRIBUTING.md` | How to propose a change, and how to add a page, a section or an entry of data |
| `AGENTS.md` (optional) | Rules for coding agents: package manager, commands they may run, data they must not invent |
| `docs/` | Longer notes: architecture, hosting and caching, SEO rules, deployment |
| `SECURITY.md` (optional) | How to report a vulnerability |

- Put commands in `package.json` scripts and name them in the README. A command nobody can find is a command nobody runs.
- State where each kind of change goes: text in `data/`, a new section in `components/`, a new URL in `pages/`.
- Write rules that tests enforce next to the test, and say so in the doc, so nobody removes a test without knowing what it protects.
- Do not copy values that change into the docs (route lists, versions, limits). Point to the file that holds them.
- If a doc says one thing and the code does another, fix the doc in the same change. Check pages, caching and rendering mode when you do.
- Comments in code explain why, not what.

## Add a page

1. Add its text and settings to `src/data/`.
2. Create `src/pages/<name>.astro`. Wrap the content in the layout with a title and a description that fit the limits.
3. Build the page from existing components. Add a new component only if no existing one fits.
4. Add the URL to the list the sitemap and tests read from.
5. Link to it from the navigation or from another page.
6. Run the tests and the build, then open the built page.

## New project checklist

1. Create the folders in the structure above. Create only the ones that have files.
2. Set the `@/` alias in `tsconfig.json`.
3. Write the layout with title, description, canonical URL and social tags as props.
4. Add `404.astro`, `robots.txt` and a sitemap.
5. Set up Vitest with `getViteConfig`, and the scripts `test`, `check` and `build`.
6. Add a data test and a redirects test before the first release.
7. Add the site check against `dist/`, and one Playwright test for the main flow.
8. Write `README.md` with the commands, and `AGENTS.md` if coding agents work on the project.
9. Run everything in CI in the order given in Tests.
