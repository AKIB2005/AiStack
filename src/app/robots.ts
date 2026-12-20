import type { MetadataRoute } from "next";
import { SITE } from "@/lib/utils";

/**
 * Search engines may index the landing page and the public item teasers.
 * AI training and data crawlers are refused everywhere. Machine endpoints
 * (installs, MCP, previews) are not for crawling.
 */
const AI_CRAWLERS = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-Web",
  "Claude-SearchBot",
  "anthropic-ai",
  "CCBot",
  "Google-Extended",
  "GoogleOther",
  "Applebot-Extended",
  "PerplexityBot",
  "Perplexity-User",
  "Bytespider",
  "Amazonbot",
  "meta-externalagent",
  "meta-externalfetcher",
  "FacebookBot",
  "cohere-ai",
  "cohere-training-data-crawler",
  "Diffbot",
  "ImagesiftBot",
  "Omgilibot",
  "Omgili",
  "YouBot",
  "AI2Bot",
  "Ai2Bot-Dolma",
  "DuckAssistBot",
  "MistralAI-User",
  "PetalBot",
  "Timpibot",
  "Webzio-Extended",
  "img2dataset",
  "Scrapy",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: AI_CRAWLERS, disallow: "/" },
      {
        userAgent: "*",
        allow: ["/", "/components/", "/prompts/", "/skills/", "/agents/", "/rules/", "/og/"],
        disallow: ["/api/", "/r/", "/raw/", "/preview/", "/p/", "/search", "/saved", "/home", "/login", "/search-index.json"],
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
