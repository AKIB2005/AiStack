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
  action: { label: string; value: string };
  live: boolean;
}

export function toCard(r: Resource): CardData {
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
    action: primaryAction(r),
    live: r.kind === "components" && !!r.localId,
  };
}
