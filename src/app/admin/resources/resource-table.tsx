"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { toast } from "sonner";
import { Eye, EyeOff, ExternalLink, LayoutGrid, List, MoreHorizontal, Pencil, Search, Star, Trash2 } from "lucide-react";
import { KINDS, getKind } from "@/content/taxonomy";
import type { Kind } from "@/content/types";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { bulkByFilter, moveToBin, setHidden, type ActionResult } from "../actions";
import { Badge, Btn, Select } from "../_components/fields";
import { Empty } from "../_components/ui";
import type { AdminItem, ResourceFilter } from "./data";
import { EditDetailsDialog } from "./edit-details";
import { AdminCard } from "./admin-card";

export function report(r: ActionResult) {
  if (r.ok) toast.success(r.message ?? "Done.");
  else toast.error(r.error);
  return r.ok;
}

const STATUSES = [
  ["all", "All"],
  ["live", "Live"],
  ["hidden", "Hidden"],
  ["edited", "Edited"],
  ["added", "Added here"],
  ["featured", "Featured"],
] as const;

/** Search box, kind, category, status and sort, all kept in the URL. */
export function ResourceFilters({ counts }: { counts: Record<string, number> }) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const [q, setQ] = useState(sp.get("q") ?? "");
  const kind = sp.get("kind") ?? "";
  const status = sp.get("status") ?? "all";

  const update = (patch: Record<string, string>) => {
    const next = new URLSearchParams(sp);
    for (const [k, v] of Object.entries(patch)) {
      if (v) next.set(k, v);
      else next.delete(k);
    }
    next.delete("page");
    router.replace(`${pathname}${next.size ? `?${next}` : ""}`);
  };

  useEffect(() => {
    if (q === (sp.get("q") ?? "")) return;
    const t = setTimeout(() => update({ q }), 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {STATUSES.map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => update({ status: id === "all" ? "" : id })}
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-sm font-medium transition",
              status === id ? "border-fg bg-fg text-bg" : "border-line bg-surface text-dim hover:text-fg",
            )}
          >
            {label}
            <span className="text-xs tabular-nums opacity-70">{(counts[id] ?? 0).toLocaleString("en-US")}</span>
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <div className="relative min-w-56 flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-subtle" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by title, slug, tag…"
            aria-label="Search resources"
            className="h-9 w-full rounded-lg border border-line bg-surface pl-9 pr-3 text-sm outline-none focus:border-brand"
          />
        </div>
        <Select aria-label="Kind" value={kind} onChange={(e) => update({ kind: e.target.value, category: "" })} className="w-auto bg-surface">
          <option value="">All kinds</option>
          {KINDS.map((k) => (
            <option key={k.id} value={k.id}>
              {k.name}
            </option>
          ))}
        </Select>
        {kind && (
          <Select aria-label="Category" value={sp.get("category") ?? ""} onChange={(e) => update({ category: e.target.value })} className="w-auto bg-surface">
            <option value="">All categories</option>
            {getKind(kind)?.categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </Select>
        )}
        <Select aria-label="Sort" value={sp.get("sort") ?? ""} onChange={(e) => update({ sort: e.target.value })} className="w-auto bg-surface">
          <option value="">Newest first</option>
          <option value="title">Title A–Z</option>
          <option value="views">Most viewed</option>
          <option value="likes">Most liked</option>
          <option value="saves">Most saved</option>
        </Select>
        <div className="flex rounded-lg border border-line bg-surface p-0.5" role="group" aria-label="Layout">
          {(["grid", "list"] as const).map((v) => {
            const active = (sp.get("view") ?? "grid") === v;
            const Icon = v === "grid" ? LayoutGrid : List;
            return (
              <button
                key={v}
                type="button"
                aria-pressed={active}
                aria-label={v === "grid" ? "Cards" : "List"}
                onClick={() => {
                  const next = new URLSearchParams(sp);
                  if (v === "grid") next.delete("view");
                  else next.set("view", v);
                  router.replace(`${pathname}${next.size ? `?${next}` : ""}`);
                }}
                className={cn("flex size-8 items-center justify-center rounded-md", active ? "bg-surface-2 text-fg" : "text-subtle hover:text-fg")}
              >
                <Icon className="size-4" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const key = (i: { kind: Kind; slug: string }) => `${i.kind}/${i.slug}`;

export function ResourceTable({ items, total, view = "grid", filter }: { items: AdminItem[]; total: number; view?: "grid" | "list"; filter: ResourceFilter }) {
  const router = useRouter();
  const [selected, setSelected] = useState<Set<string>>(new Set());
  /** True when the admin chose "Select all N results": bulk actions then cover every page of the current filters. */
  const [allMatching, setAllMatching] = useState(false);
  const [editing, setEditing] = useState<AdminItem | null>(null);
  const [pending, start] = useTransition();
  const allOnPage = items.length > 0 && items.every((i) => selected.has(key(i)));

  const clear = () => {
    setSelected(new Set());
    setAllMatching(false);
  };
  const count = allMatching ? total : selected.size;

  const toggle = (k: string) => {
    setAllMatching(false);
    setSelected((s) => {
      const n = new Set(s);
      if (n.has(k)) n.delete(k);
      else n.add(k);
      return n;
    });
  };

  const bulk = (hidden: boolean) =>
    start(async () => {
      const refs = items.filter((i) => selected.has(key(i))).map(({ kind, slug }) => ({ kind, slug }));
      if (report(await (allMatching ? bulkByFilter(filter, hidden ? "hide" : "show") : setHidden(refs, hidden)))) {
        clear();
        router.refresh();
      }
    });

  const act = (fn: () => Promise<ActionResult>) =>
    start(async () => {
      if (report(await fn())) router.refresh();
    });

  /** Deleting moves the item to the recycle bin, where it can be restored or deleted for good. */
  const remove = (i: AdminItem) => act(() => moveToBin([{ kind: i.kind, slug: i.slug }]));

  const bulkDelete = () => {
    if (count > 20 && !confirm(`Move ${count.toLocaleString("en-US")} items to the recycle bin? You can restore them from there.`)) return;
    start(async () => {
      const refs = items.filter((i) => selected.has(key(i))).map(({ kind, slug }) => ({ kind, slug }));
      if (report(await (allMatching ? bulkByFilter(filter, "bin") : moveToBin(refs)))) {
        clear();
        router.refresh();
      }
    });
  };

  if (!items.length) return <Empty>No resources match these filters.</Empty>;

  return (
    <>
      <div className={cn("flex min-h-12 items-center justify-between gap-3 text-sm", view === "grid" ? "mb-1" : "border-b border-line px-4 py-2")}>
        {count ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold">
              {count.toLocaleString("en-US")} selected{allMatching && total > items.length ? " (all results)" : ""}
            </span>
            <Btn disabled={pending} onClick={() => bulk(true)}>
              <EyeOff className="size-4" /> Hide
            </Btn>
            <Btn disabled={pending} onClick={() => bulk(false)}>
              <Eye className="size-4" /> Show
            </Btn>
            <Btn variant="danger" disabled={pending} onClick={bulkDelete}>
              <Trash2 className="size-4" /> Delete
            </Btn>
            <Btn variant="ghost" onClick={clear}>
              Clear
            </Btn>
            {allOnPage && !allMatching && total > items.length && (
              <button type="button" onClick={() => setAllMatching(true)} className="text-sm font-semibold text-brand hover:underline">
                Select all {total.toLocaleString("en-US")} results
              </button>
            )}
          </div>
        ) : (
          <span className="text-dim">{total.toLocaleString("en-US")} {total === 1 ? "result" : "results"}</span>
        )}
        {view === "grid" && (
          <label className="flex cursor-pointer items-center gap-2 text-dim">
            <input type="checkbox" checked={allOnPage} onChange={() => (allOnPage ? clear() : setSelected(new Set(items.map(key))))} className="size-4" />
            Select page
          </label>
        )}
      </div>
      {view === "grid" ? (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((i) => (
            <AdminCard
              key={key(i)}
              item={i}
              selected={selected.has(key(i))}
              busy={pending}
              onSelect={() => toggle(key(i))}
              onEdit={() => setEditing(i)}
              onToggle={() => act(() => setHidden([{ kind: i.kind, slug: i.slug }], !(i.hidden || i.draft)))}
              onDelete={() => remove(i)}
            />
          ))}
        </div>
      ) : (
      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] text-sm">
          <thead>
            <tr className="border-b border-line text-left text-xs uppercase tracking-wide text-dim">
              <th className="w-10 px-4 py-2.5">
                <input
                  type="checkbox"
                  aria-label="Select all on this page"
                  checked={allOnPage}
                  onChange={() => (allOnPage ? clear() : setSelected(new Set(items.map(key))))}
                  className="size-4 accent-[var(--color-brand)]"
                />
              </th>
              <th className="px-2 py-2.5 font-semibold">Resource</th>
              <th className="px-2 py-2.5 font-semibold">Category</th>
              <th className="px-2 py-2.5 font-semibold">Status</th>
              <th className="px-2 py-2.5 text-right font-semibold">Views</th>
              <th className="px-2 py-2.5 text-right font-semibold">Likes</th>
              <th className="px-2 py-2.5 text-right font-semibold">Saves</th>
              <th className="w-12 px-4 py-2.5" />
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {items.map((i) => {
              const k = key(i);
              const off = i.hidden || i.draft;
              return (
                <tr key={k} className={cn("hover:bg-surface-2/60", selected.has(k) && "bg-brand-soft/40")}>
                  <td className="px-4 py-2.5">
                    <input type="checkbox" aria-label={`Select ${i.title}`} checked={selected.has(k)} onChange={() => toggle(k)} className="size-4" />
                  </td>
                  <td className="max-w-[360px] px-2 py-2.5">
                    <Link href={`/admin/resources/${i.kind}/${i.slug}`} className={cn("block truncate font-medium hover:text-brand", off && "text-dim line-through decoration-subtle")}>
                      {i.title}
                    </Link>
                    <span className="block truncate font-mono text-xs text-subtle">
                      {getKind(i.kind)?.singular.toLowerCase()} · {i.slug}
                    </span>
                  </td>
                  <td className="px-2 py-2.5 text-dim">{i.categoryName}</td>
                  <td className="px-2 py-2.5">
                    <div className="flex flex-wrap gap-1">
                      {i.draft ? <Badge tone="amber">Draft</Badge> : i.hidden ? <Badge tone="red">Hidden</Badge> : <Badge tone="green">Live</Badge>}
                      {i.custom && <Badge tone="brand">Added</Badge>}
                      {i.edited && <Badge>Edited</Badge>}
                      {i.featured && (
                        <Badge tone="amber">
                          <Star className="mr-0.5 size-3" /> Featured
                        </Badge>
                      )}
                    </div>
                  </td>
                  <td className="px-2 py-2.5 text-right tabular-nums">{i.views}</td>
                  <td className="px-2 py-2.5 text-right tabular-nums">{i.likes}</td>
                  <td className="px-2 py-2.5 text-right tabular-nums">{i.saves}</td>
                  <td className="px-4 py-2.5 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button type="button" aria-label={`Actions for ${i.title}`} className="rounded-md p-1.5 text-dim hover:bg-surface-2 hover:text-fg">
                          <MoreHorizontal className="size-4" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        {i.custom ? (
                          <DropdownMenuItem asChild>
                            <Link href={`/admin/resources/${i.kind}/${i.slug}`}>
                              <Pencil className="size-4" /> Edit
                            </Link>
                          </DropdownMenuItem>
                        ) : (
                          <DropdownMenuItem onSelect={() => setEditing(i)}>
                            <Pencil className="size-4" /> Quick edit
                          </DropdownMenuItem>
                        )}
                        {!off && (
                          <DropdownMenuItem asChild>
                            <a href={`/${i.kind}/${i.slug}`} target="_blank" rel="noreferrer">
                              <ExternalLink className="size-4" /> Open on site
                            </a>
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem onSelect={() => act(() => setHidden([{ kind: i.kind, slug: i.slug }], !off))}>
                          {off ? <Eye className="size-4" /> : <EyeOff className="size-4" />} {off ? "Make live" : "Hide"}
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem variant="destructive" onSelect={() => remove(i)}>
                          <Trash2 className="size-4" /> Move to recycle bin
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      )}
      {editing && <EditDetailsDialog item={editing} onClose={() => setEditing(null)} />}
    </>
  );
}
