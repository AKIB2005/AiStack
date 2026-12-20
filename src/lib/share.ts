import { SITE } from "./utils";

/** Every share carries the AiStack name and a tagged link, so shares double as branding. */
export function shareText(title: string, summary: string) {
  return `${title}: ${summary}\n\nFound on AiStack, the UI stack for AI agents.`;
}

export function shareUrl(path: string, channel: string) {
  const base = typeof window !== "undefined" ? window.location.origin : SITE.url;
  const url = new URL(path, base);
  url.searchParams.set("utm_source", channel);
  url.searchParams.set("utm_medium", "share");
  url.searchParams.set("utm_campaign", "aistack");
  return url.toString();
}
