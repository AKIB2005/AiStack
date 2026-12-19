import { getKind, SOURCES } from "./taxonomy";
import { primaryAction } from "./index";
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
  /** Markup for HTML/CSS elements, only included when the card shows a cover. */
  html?: { html: string; css: string };
}

export function toCard(r: Resource, opts: { cover?: boolean } = {}): CardData {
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
    html: opts.cover && r.kind === "components" && r.html != null ? { html: r.html, css: r.cssCode ?? "" } : undefined,
  };
}
