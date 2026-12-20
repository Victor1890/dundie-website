import { expect, it } from "vitest";
import { pages } from "../src/data/pages";
import { site } from "../src/data/site";
import { TITLE_MAX, DESCRIPTION_MIN, DESCRIPTION_MAX } from "../src/lib/seo";

// Protects search snippets: titles and descriptions must fit the limits in src/lib/seo.ts.
it("every page has a title and description inside the limits", () => {
  for (const page of pages) {
    expect(page.title.length, page.path).toBeLessThanOrEqual(TITLE_MAX);
    expect(page.description.length, page.path).toBeGreaterThanOrEqual(DESCRIPTION_MIN);
    expect(page.description.length, page.path).toBeLessThanOrEqual(DESCRIPTION_MAX);
  }
});

it("paths are unique and absolute", () => {
  const paths = pages.map((p) => p.path);
  expect(new Set(paths).size).toBe(paths.length);
  for (const p of paths) expect(p.startsWith("/")).toBe(true);
});

it("titles are unique", () => {
  const titles = pages.map((p) => p.title);
  expect(new Set(titles).size).toBe(titles.length);
});

it("site url has no trailing slash", () => {
  expect(site.url.endsWith("/")).toBe(false);
});
