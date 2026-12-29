# Dundie website

Astro landing site. Layout of the code: [docs/architecture.md](docs/architecture.md).

## Commands

| Command | Action |
| --- | --- |
| `pnpm install` | Install dependencies |
| `pnpm dev` | Dev server at `localhost:4321` |
| `pnpm build` | Build to `dist/` |
| `pnpm preview` | Serve the build |
| `pnpm check` | Type check (`astro check`) |
| `pnpm test` | Unit and data tests (Vitest) |
| `pnpm check:dist` | SEO checks on `dist/` (run after build) |
| `pnpm test:e2e` | Playwright flows against a preview build |

CI order: check, test, build, check:dist, test:e2e.

## Environment variables

None yet.

The changelog page reads [CHANGELOG.md](https://github.com/Victor1890/dundie/blob/main/CHANGELOG.md) from the `dundie` repo during the build, so a new version appears after the next build. Each version needs a `v<version>` tag for its code links.
