import { SITE } from "@/lib/utils";
import { COMPONENTS } from "./components";
import { PROMPTS } from "./prompts";
import { SKILLS } from "./skills";
import { MCP_SERVERS } from "./mcp";
import { AGENTS, agentInstall } from "./agents";
import { RULES, ruleInstall } from "./rules";
import { KINDS, SOURCES, getKind } from "./taxonomy";
import type { Kind, Resource } from "./types";

export * from "./types";
export { KINDS, SOURCES, getKind, getCategory, KIND_IDS } from "./taxonomy";

/** Replace the {{SITE}} placeholder used in install commands with this site's URL. */
export function withSite(text: string): string {
  return text.replaceAll("{{SITE}}", SITE.url);
}

const BY_KIND: Record<Kind, Resource[]> = {
  components: COMPONENTS,
  prompts: PROMPTS,
  skills: SKILLS,
  agents: AGENTS,
  rules: RULES,
  mcp: MCP_SERVERS,
};

export const ALL: Resource[] = [...COMPONENTS, ...PROMPTS, ...SKILLS, ...AGENTS, ...RULES, ...MCP_SERVERS];

export function listResources(kind: Kind, category?: string): Resource[] {
  const items = BY_KIND[kind];
  return category ? items.filter((r) => r.category === category) : items;
}

export function getResource(kind: Kind, slug: string): Resource | undefined {
  return BY_KIND[kind].find((r) => r.slug === slug);
}

export function countByCategory(kind: Kind): Record<string, number> {
  const out: Record<string, number> = {};
  for (const r of BY_KIND[kind]) out[r.category] = (out[r.category] ?? 0) + 1;
  return out;
}

export function featured(limit = 12): Resource[] {
  // Interleave kinds so the home feed is not just components.
  const buckets = KINDS.map((k) => BY_KIND[k.id].filter((r) => r.featured));
  const out: Resource[] = [];
  for (let i = 0; out.length < limit && buckets.some((b) => b[i]); i++) {
    for (const b of buckets) if (b[i] && out.length < limit) out.push(b[i]);
  }
  return out;
}

export function latest(limit = 12): Resource[] {
  return [...ALL].sort((a, b) => b.added.localeCompare(a.added)).slice(0, limit);
}

export function popularTags(limit = 16): { tag: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const r of ALL) for (const t of r.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

export function sourceCounts() {
  return Object.values(SOURCES)
    .map((s) => ({ source: s, count: ALL.filter((r) => r.source === s.id).length }))
    .filter((x) => x.count > 0);
}

/** Simple ranked search used by the MCP server and llms.txt; the UI filters on the client. */
export function search(query: string, kind?: Kind, limit = 20): Resource[] {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  const pool = kind ? BY_KIND[kind] : ALL;
  return pool
    .map((r) => {
      const title = r.title.toLowerCase();
      const hay = `${title} ${r.summary} ${r.tags.join(" ")} ${r.category} ${r.source}`.toLowerCase();
      let score = 0;
      for (const t of terms) {
        if (!hay.includes(t)) return { r, score: -1 };
        score += title.includes(t) ? 3 : 1;
      }
      if (r.featured) score += 0.5;
      return { r, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.r);
}

export function hrefFor(r: Pick<Resource, "kind" | "slug">) {
  return `/${r.kind}/${r.slug}`;
}

/** The single command or text an agent needs to use this resource. */
export function primaryAction(r: Resource): { label: string; value: string } {
  switch (r.kind) {
    case "components":
      return r.html != null
        ? { label: "HTML + CSS", value: `${r.html}\n\n<style>\n${r.cssCode ?? ""}\n</style>` }
        : { label: "Install", value: withSite(r.install) };
    case "prompts":
      return { label: "Prompt", value: r.prompt };
    case "skills":
      return { label: "Install", value: withSite(r.install) };
    case "agents":
      return { label: "Install", value: withSite(agentInstall(r.slug)) };
    case "rules":
      return { label: "Install", value: withSite(ruleInstall(r.slug, r.filename)) };
    case "mcp":
      return r.claudeCommand
        ? { label: "Claude Code", value: withSite(r.claudeCommand) }
        : { label: "Setup", value: r.url ?? r.title };
  }
}

/** Compact record shipped to the client for the search palette. */
export interface SearchEntry {
  k: Kind;
  s: string;
  t: string;
  d: string;
  c: string;
}

export function searchIndex(): SearchEntry[] {
  return ALL.map((r) => ({
    k: r.kind,
    s: r.slug,
    t: r.title,
    d: r.summary.slice(0, 90),
    c: getKind(r.kind)?.categories.find((c) => c.id === r.category)?.name ?? r.category,
  }));
}
