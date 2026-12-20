import type { APIRoute } from "astro";
import { pages } from "@/data/pages";
import { canonicalUrl } from "@/lib/urls";

export const GET: APIRoute = ({ site }) => {
  const base = site!.href;
  const urls = pages.map((p) => `  <url><loc>${canonicalUrl(p.path, base)}</loc></url>`).join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
};
