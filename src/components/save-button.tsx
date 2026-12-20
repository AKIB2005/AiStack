"use client";

import { Bookmark } from "lucide-react";
import { useEffect } from "react";
import type { Kind } from "@/content/types";
import { cn } from "@/lib/utils";
import { useSaved } from "@/stores/saved";

/** Bookmark toggle; saved items show up on /saved. */
export function SaveButton({ kind, slug, title, className, withLabel }: { kind: Kind; slug: string; title: string; className?: string; withLabel?: boolean }) {
  const load = useSaved((s) => s.load);
  const saved = useSaved((s) => s.keys.has(`${kind}/${slug}`));
  const toggle = useSaved((s) => s.toggle);
  useEffect(() => {
    void load();
  }, [load]);

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        void toggle(kind, slug);
      }}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${title} from saved` : `Save ${title}`}
      title={saved ? "Saved" : "Save"}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md p-1.5 text-xs font-medium transition hover:bg-surface-2",
        saved ? "text-brand" : "text-dim hover:text-fg",
        className,
      )}
    >
      <Bookmark className={cn("size-4", saved && "fill-current")} />
      {withLabel && <span>{saved ? "Saved" : "Save"}</span>}
    </button>
  );
}
