import type { APIRoute } from "astro";
import { canonicalUrl } from "@/lib/urls";

export const GET: APIRoute = ({ site }) => {
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${canonicalUrl("/sitemap.xml", site!.href)}\n`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
