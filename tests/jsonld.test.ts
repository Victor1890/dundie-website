import { expect, it } from "vitest";
import { faq } from "../src/data/faq";
import { homeJsonLd, serializeJsonLd } from "../src/lib/jsonld";

const data = homeJsonLd("https://example.com/");

it("has an organization, a website and one FAQ question per entry", () => {
  const types = data["@graph"].map((n) => n["@type"]);
  expect(types).toEqual(["Organization", "WebSite", "FAQPage"]);
  const page = data["@graph"][2] as { mainEntity: unknown[] };
  expect(page.mainEntity).toHaveLength(faq.length);
});

it("serialises without a closing script tag", () => {
  expect(serializeJsonLd({ a: "</script>" })).not.toContain("</script>");
});
