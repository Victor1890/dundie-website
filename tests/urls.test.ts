import { expect, it } from "vitest";
import { canonicalUrl } from "../src/lib/urls";
import { pageTitle } from "../src/lib/seo";

it("builds canonical urls", () => {
  expect(canonicalUrl("/pricing", "https://example.com")).toBe("https://example.com/pricing");
});

it("builds page titles", () => {
  expect(pageTitle("Dundie", "Dundie")).toBe("Dundie");
  expect(pageTitle("Pricing", "Dundie")).toBe("Pricing | Dundie");
});
