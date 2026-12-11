import type { APIRoute } from "astro";
import { sitePath } from "../data/site";

export const GET: APIRoute = ({ site, url }) => {
  const sitemap = new URL(sitePath("sitemap.xml"), site ?? url);
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap.href}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
