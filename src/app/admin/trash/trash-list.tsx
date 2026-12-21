"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { RotateCcw, Trash2 } from "lucide-react";
import { CardPreview } from "@/components/card-preview";
import { getKind } from "@/content/taxonomy";
import { cn } from "@/lib/utils";
import { deleteForever, emptyBin, restoreFromBin, type ActionResult } from "../actions";
import { Btn } from "../_components/fields";
import { ago, Empty } from "../_components/ui";
import { report } from "../resources/resource-table";
import type { AdminItem } from "../resources/data";

const key = (i: { kind: string; slug: string }) => `${i.kind}/${i.slug}`;

export function TrashList({ items }: { items: AdminItem[] }) {
  const router = useRouter();
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [pending, start] = useTransition();

  const act = (fn: () => Promise<ActionResult>) =>
    start(async () => {
      if (report(await fn())) {
        setSelected(new Set());
        router.refresh();
      }
    });
  const refs = (list: AdminItem[]) => list.map(({ kind, slug }) => ({ kind, slug }));
  const chosen = items.filter((i) => selected.has(key(i)));
  const forever = (list: AdminItem[]) => {
    const what = list.length === 1 ? `"${list[0].title}"` : `${list.length} items`;
    if (confirm(`Delete ${what} for good? Likes, saves and views go too. This can't be undone.`)) act(() => deleteForever(refs(list)));
  };

  if (!items.length) return <Empty>The recycle bin is empty. Deleted resources show up here.</Empty>;

  return (
    <>
      <div className="mb-3 flex min-h-12 flex-wrap items-center justify-between gap-2 text-sm">
        {chosen.length ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold">{chosen.length} selected</span>
            <Btn disabled={pending} onClick={() => act(() => restoreFromBin(refs(chosen)))}>
              <RotateCcw className="size-4" /> Restore
            </Btn>
            <Btn variant="danger" disabled={pending} onClick={() => forever(chosen)}>
              <Trash2 className="size-4" /> Delete forever
            </Btn>
            <Btn variant="ghost" onClick={() => setSelected(new Set())}>
              Clear
            </Btn>
          </div>
        ) : (
          <label className="flex cursor-pointer items-center gap-2 text-dim">
            <input type="checkbox" onChange={() => setSelected(new Set(items.map(key)))} checked={false} className="size-4" />
            Select all
          </label>
        )}
        <Btn
          variant="danger"
          disabled={pending}
          onClick={() => confirm(`Empty the recycle bin? All ${items.length} items are deleted for good. This can't be undone.`) && act(emptyBin)}
        >
          <Trash2 className="size-4" /> Empty bin
        </Btn>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((i) => {
          const k = key(i);
          const on = selected.has(k);
          return (
            <article key={k} className={cn("overflow-hidden rounded-xl border bg-surface", on ? "border-brand ring-2 ring-brand/25" : "border-line")}>
              <div className="opacity-60 grayscale-[.5]">
                <CardPreview slug={i.slug} preview={i.card.preview} htmlBase="/admin/preview" />
              </div>
              <div className="p-4 pb-3">
                <h3 className="text-base font-bold leading-snug tracking-tight">
                  <Link href={`/admin/resources/${i.kind}/${i.slug}`} className="hover:text-brand">
                    {i.title}
                  </Link>
                </h3>
                <p className="mt-1 text-xs text-subtle">
                  {getKind(i.kind)?.singular} · {i.custom ? "added in admin" : "from the repo"} · deleted {ago(i.deletedAt)}
                </p>
              </div>
              <div className="flex items-center gap-1 border-t border-line px-2 py-1.5">
                <label className="mr-1 flex size-8 cursor-pointer items-center justify-center rounded-lg hover:bg-surface-2" title="Select">
                  <input
                    type="checkbox"
                    checked={on}
                    aria-label={`Select ${i.title}`}
                    onChange={() =>
                      setSelected((s) => {
                        const n = new Set(s);
                        if (n.has(k)) n.delete(k);
                        else n.add(k);
                        return n;
                      })
                    }
                    className="size-4"
                  />
                </label>
                <button
                  type="button"
                  disabled={pending}
                  onClick={() => act(() => restoreFromBin(refs([i])))}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold text-fg transition hover:bg-surface-2 disabled:opacity-40"
                >
                  <RotateCcw className="size-3.5" /> Restore
                </button>
                <button
                  type="button"
                  disabled={pending}
                  onClick={() => forever([i])}
                  className="ml-auto inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold text-red-600 transition hover:bg-red-500/10 disabled:opacity-40 dark:text-red-400"
                >
                  <Trash2 className="size-3.5" /> Delete forever
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
