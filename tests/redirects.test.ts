import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { pages } from "../src/data/pages";

// Protects against redirects that end in a 404 or a second hop.
const rules = readFileSync("public/_redirects", "utf8")
  .split("\n")
  .map((l) => l.trim())
  .filter((l) => l && !l.startsWith("#"))
  .map((l) => l.split(/\s+/));

it("every redirect target is a current page", () => {
  const paths = new Set(pages.map((p) => p.path));
  const sources = new Set(rules.map(([from]) => from));
  for (const [from, to] of rules) {
    expect(paths.has(to!), `${from} -> ${to}`).toBe(true);
    expect(sources.has(to!), `${from} -> ${to} is a second hop`).toBe(false);
  }
});
