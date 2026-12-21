import Link from "next/link";
import { Plus } from "lucide-react";
import { KINDS, type Kind } from "@/content";
import { requireAdmin } from "@/lib/admin";
import { PageHeader, Panel, Pager } from "../_components/ui";
import { adminCatalog, matchesStatus } from "./data";
import { ResourceFilters, ResourceTable } from "./resource-table";

export const metadata = { title: "Resources" };

const PER_PAGE = 48;
const SORTS = ["newest", "title", "views", "likes", "saves"] as const;

export default async function ResourcesPage({ searchParams }: PageProps<"/admin/resources">) {
  await requireAdmin();
  const sp = await searchParams;
  const get = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : "");
  const q = get("q").trim().toLowerCase();
  const kind = KINDS.some((k) => k.id === get("kind")) ? (get("kind") as Kind) : "";
  const status = get("status") || "all";
  const category = get("category");
  const view = get("view") === "list" ? "list" : "grid";
  const sort = (SORTS as readonly string[]).includes(get("sort")) ? get("sort") : "newest";

  const all = (await adminCatalog()).filter((i) => !i.deletedAt);
  const filtered = all.filter(
    (i) =>
      (!kind || i.kind === kind) &&
      (!category || i.category === category) &&
      matchesStatus(i, status) &&
      (!q || `${i.title} ${i.slug} ${i.summary} ${i.tags.join(" ")}`.toLowerCase().includes(q)),
  );
  const sorted =
    sort === "newest"
      ? filtered // admin-added first, then repo order
      : [...filtered].sort((a, b) =>
          sort === "title" ? a.title.localeCompare(b.title) : (b[sort as "views" | "likes" | "saves"] - a[sort as "views" | "likes" | "saves"]) || a.title.localeCompare(b.title),
        );
  const pages = Math.max(1, Math.ceil(sorted.length / PER_PAGE));
  const page = Math.min(pages, Math.max(1, Number(get("page")) || 1));
  const shown = sorted.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const counts = {
    all: all.length,
    live: all.filter((i) => matchesStatus(i, "live")).length,
    hidden: all.filter((i) => matchesStatus(i, "hidden")).length,
    edited: all.filter((i) => i.edited).length,
    added: all.filter((i) => i.custom).length,
    featured: all.filter((i) => i.featured).length,
  };
  const href = (p: number) => {
    const u = new URLSearchParams();
    for (const [k, v] of Object.entries({ q: get("q"), kind, status: status === "all" ? "" : status, category, sort: sort === "newest" ? "" : sort, view: view === "grid" ? "" : view })) if (v) u.set(k, v);
    if (p > 1) u.set("page", String(p));
    return `/admin/resources${u.size ? `?${u}` : ""}`;
  };

  return (
    <>
      <PageHeader
        title="Resources"
        count={all.length}
        description="Every card as visitors see it. Edit, feature, hide or delete anything; changes go live right away. Deleted items go to the recycle bin."
        actions={
          <Link href={`/admin/resources/new${kind ? `?kind=${kind}` : ""}`} className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand px-3.5 text-sm font-semibold text-white hover:opacity-90">
            <Plus className="size-4" /> Add resource
          </Link>
        }
      />
      <ResourceFilters counts={counts} />
      {view === "grid" ? (
        <div className="mt-4">
          <ResourceTable items={shown} total={sorted.length} view={view} />
          <div className="mt-4 overflow-hidden rounded-xl border border-line bg-surface empty:hidden [&>div]:border-t-0">
            <Pager page={page} pages={pages} href={href} />
          </div>
        </div>
      ) : (
        <Panel className="mt-4">
          <ResourceTable items={shown} total={sorted.length} view={view} />
          <Pager page={page} pages={pages} href={href} />
        </Panel>
      )}
    </>
  );
}
