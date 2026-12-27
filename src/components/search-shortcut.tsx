"use client";

import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

const subscribe = () => () => {};
const getServerSnapshot = () => "";

function getShortcutLabel() {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  const platform = nav.userAgentData?.platform || navigator.platform || nav.userAgent || "";
  return /mac|iphone|ipad|ipod/i.test(platform) ? "⌘K" : "Ctrl K";
}

/** Keyboard shortcut label for search: ⌘K on Mac, Ctrl K elsewhere. */
export function SearchShortcut({ kbd, className }: { kbd?: boolean; className?: string }) {
  const label = useSyncExternalStore(subscribe, getShortcutLabel, getServerSnapshot);
  if (!kbd) return <span className={className}>{label || "Ctrl K"}</span>;
  return (
    <kbd className={cn("inline-grid shrink-0 rounded-md border border-line bg-surface px-1.5 py-0.5 text-center font-mono text-[11px] whitespace-nowrap", className)}>
      <span aria-hidden className="invisible col-start-1 row-start-1">
        Ctrl K
      </span>
      <span className="col-start-1 row-start-1">{label}</span>
    </kbd>
  );
}
