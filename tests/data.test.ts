import { expect, it } from "vitest";
import { faq } from "../src/data/faq";
import { roles, system } from "../src/data/home";
import { policy } from "../src/data/privacy";

// The page scripts and sections assume these lists are never empty and ids are unique.
it("home data is filled in", () => {
  expect(faq.length).toBeGreaterThan(0);
  expect(roles.items.length).toBeGreaterThan(0);
  for (const r of roles.items) expect(r.prompt.length, r.label).toBeGreaterThan(0);
});

it("diagram bars stay inside the track", () => {
  const all = [...system.cascaded.bars, ...system.duplex.you, ...system.duplex.emma];
  for (const b of all) expect(b.left + b.width, b.label).toBeLessThanOrEqual(100);
});

it("policy section ids are unique", () => {
  const ids = policy.map((s) => s.id);
  expect(new Set(ids).size).toBe(ids.length);
});
