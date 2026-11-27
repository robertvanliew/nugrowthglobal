import type { APIRoute } from "astro";
import { routes } from "../lib/routes";
import { siteUrl } from "../lib/facts";
import { company } from "../config/company";

const lastmod = new Date().toISOString().slice(0, 10);

export const GET: APIRoute = () => {
  // Sitemaps need absolute URLs; entries appear once company.domain is set.
  const paths = siteUrl ? [...routes.map((r) => r.path), ...(company.capabilityStatement.available ? [company.capabilityStatement.path] : [])] : [];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${siteUrl}${p}</loc><lastmod>${lastmod}</lastmod></url>`).join("\n")}
</urlset>
`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
