"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

/**
 * Goes back to wherever the visitor came from (keeping their scroll position
 * and filters); falls back to the item's category when the page was opened
 * directly, e.g. from a shared link.
 */
export function BackButton({ fallbackHref, label = "Back" }: { fallbackHref: string; label?: string }) {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={() => {
        const cameFromHere = document.referrer && new URL(document.referrer).origin === window.location.origin;
        if (cameFromHere && window.history.length > 1) router.back();
        else router.push(fallbackHref);
      }}
      className="mb-3 inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 text-sm font-medium text-dim transition hover:border-subtle hover:text-fg"
    >
      <ArrowLeft className="size-4" /> {label}
    </button>
  );
}
