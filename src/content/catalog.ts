import { cacheLife, cacheTag } from "next/cache";
import { pool } from "@/lib/db-pool";
import { COMPONENTS } from "./components";
import { PROMPTS } from "./prompts";
import { SKILLS, skillInstall } from "./skills";
import { AGENTS } from "./agents";
import { RULES } from "./rules";
import { TEMPLATES } from "./templates";
import { KIND_IDS } from "./taxonomy";
import type { Kind, Resource } from "./types";

/**
 * The live catalog: items from the repo (src/content) merged with what admins
 * changed in /admin, stored in Postgres:
 *   resource_override  hide, feature or re-word a repo item
 *   custom_resource    items added from the admin panel
 * The database part is small and cached under the "catalog" tag; admin actions
 * call updateTag("catalog"), so every page sees a change on its next request.
 */

export const CATALOG_TAG = "catalog";

/** The repo's items, before any admin change. */
export const STATIC_BY_KIND: Record<Kind, Resource[]> = {
  components: COMPONENTS,
  prompts: PROMPTS,
  skills: SKILLS,
  agents: AGENTS,
  rules: RULES,
  templates: TEMPLATES,
};

export interface OverrideRow {
  kind: Kind;
  slug: string;
  hidden: boolean;
  featured: boolean | null;
  title: string | null;
  summary: string | null;
  category: string | null;
  tags: string[] | null;
}

export interface CustomRow {
  kind: Kind;
  slug: string;
  title: string;
  summary: string;
  category: string;
  tags: string[];
  data: Record<string, unknown>;
  published: boolean;
  featured: boolean;
  created_at: string;
}

interface Overrides {
  overrides: OverrideRow[];
  custom: CustomRow[];
}

const EMPTY: Overrides = { overrides: [], custom: [] };

/** Admin changes from the database. Empty when there is no database (local builds). */
export async function loadOverrides(): Promise<Overrides> {
  "use cache";
  cacheTag(CATALOG_TAG);
  // Kept until an admin change calls updateTag(CATALOG_TAG). A time-based expiry
  // would make every cached page rebuild and re-save on its own, which only costs
  // cache writes and storage: nothing changes without an admin action.
  cacheLife("max");
  if (!process.env.DATABASE_URL) return EMPTY;
  try {
    const [o, c] = await Promise.all([
      pool.query<OverrideRow>(
        `select kind, slug, (hidden or deleted_at is not null or purged) as hidden, featured, title, summary, category, tags from resource_override`,
      ),
      pool.query<CustomRow>(
        `select kind, slug, title, summary, category, tags, data, published, featured, created_at::text from custom_resource where published`,
      ),
    ]);
    return { overrides: o.rows, custom: c.rows };
  } catch (err) {
    // Never take the site down because the admin tables are unreachable: serve the repo catalog.
    console.error("catalog: could not load admin overrides", err);
    return EMPTY;
  }
}

const str = (v: unknown) => (typeof v === "string" ? v : "");
const strList = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);

/** Turn an admin-added row into a full catalog item. */
export function customToResource(row: CustomRow): Resource | null {
  const base = {
    slug: row.slug,
    title: row.title,
    summary: row.summary,
    category: row.category,
    tags: row.tags ?? [],
    source: "aistack" as const,
    added: row.created_at.slice(0, 10),
    featured: row.featured,
  };
  const d = row.data ?? {};
  switch (row.kind) {
    case "components":
      if (!str(d.html)) return null;
      return { ...base, kind: "components", install: "", html: str(d.html), cssCode: str(d.cssCode), styling: "css" };
    case "prompts": {
      const prompt = str(d.prompt);
      const variables = [...new Set([...prompt.matchAll(/\{\{\s*([\w-]+)\s*\}\}/g)].map((m) => m[1]))];
      return { ...base, kind: "prompts", prompt, variables, worksWith: strList(d.worksWith) };
    }
    case "skills":
      return { ...base, kind: "skills", author: "AiStack", skillMd: str(d.skillMd), install: skillInstall(row.slug) };
    case "agents":
      return { ...base, kind: "agents", content: str(d.content), tools: strList(d.tools), model: str(d.model) || undefined };
    case "rules":
      return { ...base, kind: "rules", content: str(d.content), filename: str(d.filename) || "AGENTS.md" };
    default:
      return null;
  }
}

export interface Catalog {
  all: Resource[];
  byKind: Record<Kind, Resource[]>;
  get(kind: Kind, slug: string): Resource | undefined;
}

let memo: { key: string; catalog: Catalog } | null = null;

function build(o: Overrides): Catalog {
  const edits = new Map(o.overrides.map((r) => [`${r.kind}/${r.slug}`, r]));
  const byKind = {} as Record<Kind, Resource[]>;
  for (const kind of KIND_IDS) {
    const repo = STATIC_BY_KIND[kind];
    const items: Resource[] = [];
    const seen = new Set<string>();
    for (const r of repo) {
      const e = edits.get(`${kind}/${r.slug}`);
      seen.add(r.slug);
      if (!e) {
        items.push(r);
        continue;
      }
      if (e.hidden) continue;
      items.push({
        ...r,
        title: e.title ?? r.title,
        summary: e.summary ?? r.summary,
        category: e.category ?? r.category,
        tags: e.tags ?? r.tags,
        featured: e.featured ?? r.featured,
      } as Resource);
    }
    // Admin-added items come first so new work shows up at the top of listings.
    const added = o.custom
      .filter((c) => c.kind === kind && !seen.has(c.slug) && !edits.get(`${kind}/${c.slug}`)?.hidden)
      .map(customToResource)
      .filter((r): r is Resource => r != null);
    byKind[kind] = [...added, ...items];
  }
  const index = new Map<string, Resource>();
  for (const kind of KIND_IDS) for (const r of byKind[kind]) index.set(`${kind}/${r.slug}`, r);
  return {
    all: KIND_IDS.flatMap((k) => byKind[k]),
    byKind,
    get: (kind, slug) => index.get(`${kind}/${slug}`),
  };
}

/** The catalog as visitors see it. Rebuilt only when the admin changes differ. */
export async function getCatalog(): Promise<Catalog> {
  const o = await loadOverrides();
  const key = JSON.stringify(o);
  if (memo?.key !== key) memo = { key, catalog: build(o) };
  return memo.catalog;
}
