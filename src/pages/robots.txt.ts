import type { APIRoute } from "astro";
import { siteUrl } from "../lib/facts";

// Search engines and AI answer engines are welcome: buyers verify vendors in both.
const aiAgents = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot-Extended", "Bingbot"];

export const GET: APIRoute = () => {
  const lines = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "Disallow: /request-a-quote/sent",
    "Disallow: /print/",
    "",
    ...aiAgents.flatMap((a) => [`User-agent: ${a}`, "Allow: /", "Disallow: /api/", ""]),
  ];
  if (siteUrl) lines.push(`Sitemap: ${siteUrl}/sitemap.xml`);
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
