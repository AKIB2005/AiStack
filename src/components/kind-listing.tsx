import Link from "next/link";
import { countByCategory, listResources, SOURCES, type KindInfo } from "@/content";
import { toCard } from "@/content/card";
import { Icon } from "@/lib/icons";
import { cn } from "@/lib/utils";
import { ResourceBrowser } from "./resource-browser";

/** Listing for one kind, optionally narrowed to one category. */
export function KindListing({ kind, category }: { kind: KindInfo; category?: string }) {
  const items = listResources(kind.id, category);
  const counts = countByCategory(kind.id);
  const cat = kind.categories.find((c) => c.id === category);
  const sourceIds = [...new Set(items.map((i) => i.source))];

  return (
    <>
      <header className="mb-4 rounded-xl border border-line bg-surface p-5 sm:p-6">
        <nav aria-label="Breadcrumb" className="mb-2 text-sm text-dim">
          <Link href="/home" className="hover:text-fg">Home</Link>
          <span className="mx-1.5 text-subtle">/</span>
          {cat ? (
            <>
              <Link href={`/${kind.id}`} className="hover:text-fg">{kind.name}</Link>
              <span className="mx-1.5 text-subtle">/</span>
              <span className="text-fg">{cat.name}</span>
            </>
          ) : (
            <span className="text-fg">{kind.name}</span>
          )}
        </nav>
        <div className="flex items-start gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
            <Icon name={cat?.icon ?? kind.icon} className="size-5" />
          </span>
          <div>
            <h1 className="text-2xl font-black tracking-tight sm:text-3xl">{cat ? cat.name : kind.name}</h1>
            <p className="mt-1 max-w-2xl text-dim">{cat ? cat.description : kind.description}</p>
          </div>
        </div>
        <div className="scrollbar-thin -mx-1 mt-4 flex gap-1.5 overflow-x-auto px-1 pb-1">
          <Chip href={`/${kind.id}`} active={!category} label="All" count={listResources(kind.id).length} />
          {kind.categories.filter((c) => counts[c.id] || c.id === category).map((c) => (
            <Chip key={c.id} href={`/${kind.id}/category/${c.id}`} active={c.id === category} label={c.name} count={counts[c.id] ?? 0} icon={c.icon} />
          ))}
        </div>
      </header>
      <ResourceBrowser items={items.map((r) => toCard(r))} sources={sourceIds.map((id) => ({ id, name: SOURCES[id].name }))} />
    </>
  );
}

function Chip({ href, active, label, count, icon }: { href: string; active: boolean; label: string; count: number; icon?: string }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition",
        active ? "border-fg bg-fg text-bg" : "border-line bg-surface text-dim hover:border-subtle hover:text-fg",
      )}
    >
      {icon && <Icon name={icon} className="size-3.5" />}
      {label}
      <span className={cn("text-xs tabular-nums", active ? "opacity-70" : "text-subtle")}>{count}</span>
    </Link>
  );
}
