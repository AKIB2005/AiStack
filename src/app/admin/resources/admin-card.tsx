"use client";

import Link from "next/link";
import { Bookmark, Eye, EyeOff, ExternalLink, Heart, Pencil, Star, Trash2 } from "lucide-react";
import { CardPreview } from "@/components/card-preview";
import { cn } from "@/lib/utils";
import type { AdminItem } from "./data";

interface Props {
  item: AdminItem;
  selected: boolean;
  busy: boolean;
  onSelect: () => void;
  onEdit: () => void;
  onToggle: () => void;
  onDelete: () => void;
}

/**
 * The public site's card (components/resource-card.tsx) with admin controls:
 * the same preview, title and summary, plus status, stats and actions.
 */
export function AdminCard({ item, selected, busy, onSelect, onEdit, onToggle, onDelete }: Props) {
  const off = item.hidden || item.draft;
  const admin = `/admin/resources/${item.kind}/${item.slug}`;
  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-xl border bg-surface transition hover:shadow-[0_1px_0_0_var(--line),0_8px_24px_-12px_rgb(0_0_0/.15)]",
        selected ? "border-brand ring-2 ring-brand/25" : "border-line hover:border-subtle/60",
      )}
    >
      <div className={cn("relative", off && "opacity-55 grayscale-[.4]")}>
        <CardPreview slug={item.slug} preview={item.card.preview} htmlBase={item.hidden || item.draft ? "/admin/preview" : undefined} />
      </div>

      <div className="absolute right-2.5 top-2.5 z-20 flex flex-wrap justify-end gap-1">
        {item.draft ? (
          <Pill tone="amber">Draft</Pill>
        ) : item.hidden ? (
          <Pill tone="red">Hidden</Pill>
        ) : null}
        {item.featured && (
          <Pill tone="amber">
            <Star className="size-3" /> Featured
          </Pill>
        )}
        {item.custom && <Pill tone="brand">Added</Pill>}
        {item.edited && <Pill>Edited</Pill>}
      </div>

      <div className="p-4 pb-3">
        <h3 className="text-base font-bold leading-snug tracking-tight sm:text-lg">
          <Link href={admin} className={cn("hover:text-brand", off && "text-dim")}>
            {item.title}
          </Link>
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-dim">{item.summary}</p>
        <div className="mt-2.5 flex items-center gap-3 text-xs text-subtle">
          <span className="truncate">{item.categoryName}</span>
          <span className="ml-auto flex shrink-0 items-center gap-2.5 tabular-nums">
            <span className="inline-flex items-center gap-1" title="Views">
              <Eye className="size-3.5" /> {item.views}
            </span>
            <span className="inline-flex items-center gap-1" title="Likes">
              <Heart className="size-3.5" /> {item.likes}
            </span>
            <span className="inline-flex items-center gap-1" title="Saves">
              <Bookmark className="size-3.5" /> {item.saves}
            </span>
          </span>
        </div>
      </div>

      <div className="flex items-center gap-1 border-t border-line px-2 py-1.5">
        <label className="mr-1 flex size-8 cursor-pointer items-center justify-center rounded-lg hover:bg-surface-2" title="Select">
          <input type="checkbox" checked={selected} onChange={onSelect} aria-label={`Select ${item.title}`} className="size-4" />
        </label>
        {off ? (
          <IconButton label="Open the admin preview" href={admin}>
            <ExternalLink className="size-4" />
          </IconButton>
        ) : (
          <IconButton label="Open on the site" href={`/${item.kind}/${item.slug}`} external>
            <ExternalLink className="size-4" />
          </IconButton>
        )}
        <IconButton label="Edit" onClick={item.custom ? undefined : onEdit} href={item.custom ? admin : undefined}>
          <Pencil className="size-4" />
        </IconButton>
        <IconButton label={off ? "Put back on the site" : "Hide from the site"} onClick={onToggle} disabled={busy}>
          {off ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
        </IconButton>
        <button
          type="button"
          onClick={onDelete}
          disabled={busy}
          title="Move to the recycle bin"
          className="ml-auto inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold text-red-600 transition hover:bg-red-500/10 disabled:opacity-40 dark:text-red-400"
        >
          <Trash2 className="size-3.5" /> Delete
        </button>
      </div>
    </article>
  );
}

function Pill({ tone = "neutral", children }: { tone?: "neutral" | "amber" | "red" | "brand"; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-semibold shadow-sm backdrop-blur",
        tone === "neutral" && "bg-surface/90 text-dim",
        tone === "amber" && "bg-amber-400/90 text-amber-950",
        tone === "red" && "bg-red-600/90 text-white",
        tone === "brand" && "bg-brand/90 text-white",
      )}
    >
      {children}
    </span>
  );
}

function IconButton({ label, href, external, onClick, disabled, children }: { label: string; href?: string; external?: boolean; onClick?: () => void; disabled?: boolean; children: React.ReactNode }) {
  const cls = "inline-flex size-8 items-center justify-center rounded-lg text-dim transition hover:bg-surface-2 hover:text-fg disabled:opacity-40";
  if (href)
    return external ? (
      <a href={href} target="_blank" rel="noreferrer" aria-label={label} title={label} className={cls}>
        {children}
      </a>
    ) : (
      <Link href={href} aria-label={label} title={label} className={cls}>
        {children}
      </Link>
    );
  return (
    <button type="button" onClick={onClick} disabled={disabled} aria-label={label} title={label} className={cls}>
      {children}
    </button>
  );
}
