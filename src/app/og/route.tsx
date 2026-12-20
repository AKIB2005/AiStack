import { ogImage } from "@/lib/og";

/** Default link preview for the site. */
export function GET() {
  return ogImage({
    eyebrow: "7,400+ resources",
    title: "The UI stack your AI agent can actually use.",
    subtitle: "Components with live previews, copy-ready prompts, Claude skills, subagents and agent rules. Install with one command or through MCP.",
  });
}
