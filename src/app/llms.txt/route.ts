import { KINDS, listResources, primaryAction } from "@/content";
import { SITE } from "@/lib/utils";

/** Plain-text map of the whole catalog for agents without MCP. */
export function GET() {
  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.tagline}`,
    "",
    `MCP server: ${SITE.url}/api/mcp (Streamable HTTP). Claude Code: claude mcp add --transport http aistack ${SITE.url}/api/mcp`,
    "",
  ];
  for (const k of KINDS) {
    lines.push(`## ${k.name}`, "", k.description, "");
    for (const c of k.categories) {
      const items = listResources(k.id, c.id);
      if (!items.length) continue;
      lines.push(`### ${c.name}`, "");
      for (const r of items) {
        const a = k.id === "prompts" ? "" : ` Install: \`${primaryAction(r).value.split("\n")[0]}\``;
        lines.push(`- [${r.title}](${SITE.url}/${r.kind}/${r.slug}): ${r.summary}${a}`);
      }
      lines.push("");
    }
  }
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
