import type { APIRoute } from "astro";
import { siteUrl } from "../lib/facts";

// One rule for every crawler: search engines, AI answer engines and agents are all welcome.
// (Named groups would replace these rules for that bot, so keep exceptions here only if deliberate.)
export const GET: APIRoute = () => {
  const lines = ["User-agent: *", "Allow: /", "Disallow: /api/", "Disallow: /request-a-quote/sent", "Disallow: /print/"];
  if (siteUrl) lines.push("", `Sitemap: ${siteUrl}/sitemap.xml`);
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
