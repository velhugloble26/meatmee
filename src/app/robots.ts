import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/site";

// Search engines, social previews and AI crawlers/assistants are explicitly welcome.
const BOTS = [
  "Googlebot", "Bingbot", "Twitterbot", "facebookexternalhit", "Applebot", "DuckDuckBot",
  "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "Claude-SearchBot", "anthropic-ai",
  "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "CCBot",
  "Bytespider", "Amazonbot", "cohere-ai", "meta-externalagent", "DuckAssistBot", "YouBot", "MistralAI-User",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }, ...BOTS.map((userAgent) => ({ userAgent, allow: "/" }))],
    sitemap: [`${SITE_URL}/sitemap.xml`, `${SITE_URL}/sitemap.txt`],
    host: SITE_URL,
  };
}
