import type { APIRoute } from "astro";
import { sitePath } from "../data/site";

export const GET: APIRoute = ({ site, url }) => {
  const homepage = new URL(sitePath(), site ?? url);
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${homepage.href}</loc></url>
</urlset>
`;

  return new Response(sitemap, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
