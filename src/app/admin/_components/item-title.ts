import { getResource, type Kind } from "@/content";
import { STATIC_BY_KIND } from "@/content/catalog";

/** Display title for an item, even if it is hidden or was deleted. */
export async function itemTitle(kind: Kind, slug: string): Promise<string> {
  return (await getResource(kind, slug))?.title ?? STATIC_BY_KIND[kind]?.find((r) => r.slug === slug)?.title ?? slug;
}
