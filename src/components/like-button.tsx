"use client";

import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import type { Kind } from "@/content/types";
import { cn } from "@/lib/utils";
import { formatCount, itemKey, useEngagement } from "@/stores/engagement";

/** Heart with the real like count. `overlay` styles it as a floating pill on a card preview. */
export function LikeButton({ kind, slug, title, overlay, className }: { kind: Kind; slug: string; title: string; overlay?: boolean; className?: string }) {
  const key = itemKey(kind, slug);
  const load = useEngagement((s) => s.load);
  const liked = useEngagement((s) => s.liked.has(key));
  const count = useEngagement((s) => s.counts[key]?.[0] ?? 0);
  const toggle = useEngagement((s) => s.toggleLike);
  const [pop, setPop] = useState(false);
  useEffect(() => {
    void load();
  }, [load]);

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!liked) {
          setPop(true);
          setTimeout(() => setPop(false), 350);
        }
        void toggle(kind, slug);
      }}
      aria-pressed={liked}
      aria-label={liked ? `Unlike ${title}` : `Like ${title}`}
      title={liked ? "Liked" : "Like"}
      className={cn(
        "inline-flex items-center gap-1 text-xs font-semibold tabular-nums transition",
        overlay
          ? "h-8 rounded-full border border-line bg-surface/90 px-2.5 shadow-sm backdrop-blur hover:border-subtle"
          : "rounded-md p-1.5 hover:bg-surface-2",
        liked ? "text-rose-500" : "text-dim hover:text-fg",
        className,
      )}
    >
      <Heart className={cn("size-4 transition-transform", liked && "fill-current", pop && "scale-125")} />
      {count > 0 && <span>{formatCount(count)}</span>}
    </button>
  );
}
