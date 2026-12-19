import { getKind, SOURCES } from "./taxonomy";
import { primaryAction, withSite } from "./index";
import type { Kind, Resource, SourceId } from "./types";

/** Everything a card needs, small enough to send to the client. */
export interface CardData {
  kind: Kind;
  slug: string;
  title: string;
  summary: string;
  category: string;
  categoryName: string;
  categoryIcon: string;
  tags: string[];
  source: SourceId;
  sourceName: string;
  added: string;
  featured: boolean;
  /** What the card's copy button copies: inline text, or a URL fetched on click for long texts. */
  action: { label: string; value?: string; src?: string };
  live: boolean;
  isHtml: boolean;
  /** What the card's preview area shows. */
  preview: CardPreview;
}

export type CardPreview =
  | { type: "live" }
  | { type: "html" }
  | { type: "text"; label: string; body: string; mono: boolean };

/** Drop YAML frontmatter and leading blank lines so previews start with real content. */
function stripFrontmatter(text: string) {
  return text.replace(/^---\n[\s\S]*?\n---\n/, "").replace(/^\s+/, "");
}

const clip = (text: string, n = 260) => (text.length > n ? text.slice(0, n).trimEnd() + "…" : text);

function previewFor(r: Resource): CardPreview {
  switch (r.kind) {
    case "components":
      return r.html != null ? { type: "html" } : { type: "live" };
    case "prompts":
      return { type: "text", label: "Prompt", body: clip(r.prompt), mono: false };
    case "skills":
      return r.skillMd
        ? { type: "text", label: "SKILL.md", body: clip(stripFrontmatter(r.skillMd)), mono: true }
        : { type: "text", label: "Install", body: clip(withSite(r.install)), mono: true };
    case "agents":
      return { type: "text", label: `${r.slug}.md`, body: clip(stripFrontmatter(r.content)), mono: true };
    case "rules":
      return { type: "text", label: r.filename.split("/").pop() ?? r.filename, body: clip(stripFrontmatter(r.content)), mono: true };
    case "mcp":
      return r.claudeCommand
        ? { type: "text", label: "Install", body: withSite(r.claudeCommand), mono: true }
        : { type: "text", label: r.tools.length ? "Tools" : "MCP server", body: r.tools.length ? r.tools.slice(0, 8).join("  ·  ") : r.summary, mono: r.tools.length > 0 };
  }
}

export function toCard(r: Resource): CardData {
  const isHtml = r.kind === "components" && r.html != null;
  const action = primaryAction(r);
  const cat = getKind(r.kind)?.categories.find((c) => c.id === r.category);
  return {
    kind: r.kind,
    slug: r.slug,
    title: r.title,
    summary: r.summary,
    category: r.category,
    categoryName: cat?.name ?? r.category,
    categoryIcon: cat?.icon ?? "Square",
    tags: r.tags.slice(0, 4),
    source: r.source,
    sourceName: SOURCES[r.source].name,
    added: r.added,
    featured: !!r.featured,
    action:
      r.kind === "prompts"
        ? { label: action.label, src: `/raw/prompts/${r.slug}` }
        : isHtml
          ? { label: action.label, src: `/raw/elements/${r.slug}` }
          : action,
    live: r.kind === "components" && (!!r.localId || r.html != null),
    isHtml,
    preview: previewFor(r),
  };
}
