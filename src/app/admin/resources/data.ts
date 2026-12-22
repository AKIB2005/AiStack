import { getCategory, KIND_IDS, type Kind, type Resource } from "@/content";
import { customToResource, STATIC_BY_KIND, type CustomRow, type OverrideRow } from "@/content/catalog";
import { toCard, type CardData } from "@/content/card";
import { rows } from "@/lib/admin";

export type Status = "live" | "hidden" | "edited" | "added" | "draft" | "featured";

export interface AdminItem {
  kind: Kind;
  slug: string;
  title: string;
  summary: string;
  category: string;
  categoryName: string;
  tags: string[];
  featured: boolean;
  added: string;
  hidden: boolean;
  edited: boolean;
  custom: boolean;
  draft: boolean;
  /** In the recycle bin since this time (off the site, restorable). */
  deletedAt: string | null;
  likes: number;
  saves: number;
  views: number;
  copies: number;
  /** The same card data the public site renders. */
  card: CardData;
}

/** Every item, including hidden ones, drafts and the recycle bin (not purged ones), with admin changes and engagement applied. Never cached. */
export async function adminCatalog(): Promise<AdminItem[]> {
  const [overrides, custom, stats] = await Promise.all([
    rows<OverrideRow & { deleted_at: string | null; purged: boolean }>(
      `select kind, slug, hidden, featured, title, summary, category, tags, deleted_at::text, purged from resource_override`,
    ),
    rows<CustomRow>(`select kind, slug, title, summary, category, tags, data, published, featured, created_at::text from custom_resource order by created_at desc`),
    rows<{ key: string; likes: number; saves: number; views: number; copies: number }>(`
      select key, sum(likes)::int as likes, sum(saves)::int as saves, sum(views)::int as views, sum(copies)::int as copies from (
        select kind || '/' || slug as key, count(*) as likes, 0 as saves, 0 as views, 0 as copies from item_like group by 1
        union all select kind || '/' || slug, 0, count(*), 0, 0 from saved_item group by 1
        union all select kind || '/' || slug, 0, 0, count(*) filter (where type = 'view'), count(*) filter (where type = 'copy') from item_event group by 1
      ) t group by key`),
  ]);
  const edits = new Map(overrides.map((o) => [`${o.kind}/${o.slug}`, o]));
  const counts = new Map(stats.map((s) => [s.key, s]));

  const toItem = (r: Resource, flags: Pick<AdminItem, "hidden" | "edited" | "custom" | "draft" | "deletedAt">): AdminItem => {
    const c = counts.get(`${r.kind}/${r.slug}`);
    return {
      kind: r.kind,
      slug: r.slug,
      title: r.title,
      summary: r.summary,
      category: r.category,
      categoryName: getCategory(r.kind, r.category)?.name ?? r.category,
      tags: r.tags,
      featured: Boolean(r.featured),
      added: r.added,
      likes: c?.likes ?? 0,
      saves: c?.saves ?? 0,
      views: c?.views ?? 0,
      copies: c?.copies ?? 0,
      card: toCard(r),
      ...flags,
    };
  };

  const out: AdminItem[] = [];
  for (const row of custom) {
    const r = customToResource(row);
    const e = edits.get(`${row.kind}/${row.slug}`);
    if (r && !e?.purged) out.push(toItem(r, { hidden: false, edited: false, custom: true, draft: !row.published, deletedAt: e?.deleted_at ?? null }));
  }
  for (const kind of KIND_IDS) {
    for (const r of STATIC_BY_KIND[kind]) {
      const e = edits.get(`${kind}/${r.slug}`);
      if (e?.purged) continue;
      const merged = e
        ? ({ ...r, title: e.title ?? r.title, summary: e.summary ?? r.summary, category: e.category ?? r.category, tags: e.tags ?? r.tags, featured: e.featured ?? r.featured } as Resource)
        : r;
      const edited = Boolean(e && (e.title || e.summary || e.category || e.tags || e.featured != null));
      out.push(toItem(merged, { hidden: Boolean(e?.hidden), edited, custom: false, draft: false, deletedAt: e?.deleted_at ?? null }));
    }
  }
  return out;
}

export function matchesStatus(i: AdminItem, status: string) {
  if (i.deletedAt) return status === "trash";
  switch (status) {
    case "live":
      return !i.hidden && !i.draft;
    case "hidden":
      return i.hidden || i.draft;
    case "edited":
      return i.edited;
    case "added":
      return i.custom;
    case "featured":
      return i.featured;
    case "trash":
      return false;
    default:
      return true;
  }
}

export interface ResourceFilter {
  q?: string;
  kind?: string;
  category?: string;
  status?: string;
}

/** The resources page's filters, shared with bulk actions so "all results" means exactly what the admin sees. */
export function filterAdminItems(items: AdminItem[], f: ResourceFilter): AdminItem[] {
  const q = (f.q ?? "").trim().toLowerCase();
  const status = f.status || "all";
  return items.filter(
    (i) =>
      !i.deletedAt &&
      (!f.kind || i.kind === f.kind) &&
      (!f.category || i.category === f.category) &&
      matchesStatus(i, status) &&
      (!q || `${i.title} ${i.slug} ${i.summary} ${i.tags.join(" ")}`.toLowerCase().includes(q)),
  );
}

/** The raw admin-added row for the edit form. */
export async function customRow(kind: Kind, slug: string): Promise<CustomRow | undefined> {
  return (
    await rows<CustomRow>(
      `select kind, slug, title, summary, category, tags, data, published, featured, created_at::text from custom_resource where kind = $1 and slug = $2`,
      [kind, slug],
    )
  )[0];
}
