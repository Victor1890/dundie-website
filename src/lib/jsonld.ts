import { faq } from "@/data/faq";
import { site } from "@/data/site";
import { canonicalUrl } from "@/lib/urls";

/** Structured data for the home page: the organisation, the site and the FAQ. */
export function homeJsonLd(base: string) {
  const abs = (p: string) => canonicalUrl(p, base);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": abs("/#organization"),
        name: site.name,
        url: abs("/"),
        logo: abs(site.logo),
        sameAs: [site.links.github],
      },
      {
        "@type": "WebSite",
        "@id": abs("/#website"),
        name: site.name,
        url: abs("/"),
        inLanguage: site.locale,
        publisher: { "@id": abs("/#organization") },
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };
}

/** Safe to embed in a <script> tag: no "</script>" can be formed. */
export const serializeJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
