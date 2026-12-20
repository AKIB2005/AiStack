"use client";

import { create } from "zustand";
import type { Kind } from "@/content/types";

export const itemKey = (kind: Kind, slug: string) => `${kind}/${slug}`;

type Counts = Record<string, [likes: number, saves: number]>;

interface EngagementState {
  liked: Set<string>;
  saved: Set<string>;
  /** Real totals from the database, keyed by "kind/slug". */
  counts: Counts;
  status: "idle" | "loading" | "ready" | "signed-out" | "error";
  load: () => Promise<void>;
  toggleLike: (kind: Kind, slug: string) => Promise<void>;
  toggleSave: (kind: Kind, slug: string) => Promise<void>;
}

function bump(counts: Counts, key: string, index: 0 | 1, delta: number): Counts {
  const cur = counts[key] ?? [0, 0];
  const next: [number, number] = [cur[0], cur[1]];
  next[index] = Math.max(0, next[index] + delta);
  return { ...counts, [key]: next };
}

/** Likes and saves for the signed-in user plus site-wide counts; loaded once per visit, updated optimistically. */
export const useEngagement = create<EngagementState>((set, get) => {
  async function toggle(kind: Kind, slug: string, which: "liked" | "saved") {
    const k = itemKey(kind, slug);
    const index = which === "liked" ? 0 : 1;
    const had = get()[which].has(k);
    const apply = (on: boolean) => {
      const nextSet = new Set(get()[which]);
      if (on) nextSet.add(k);
      else nextSet.delete(k);
      set({ [which]: nextSet, counts: bump(get().counts, k, index, on ? 1 : -1) } as Partial<EngagementState>);
    };
    apply(!had);
    const res = await fetch(which === "liked" ? "/api/likes" : "/api/saves", {
      method: had ? "DELETE" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, slug }),
    }).catch(() => null);
    if (!res?.ok) apply(had); // roll back
  }

  return {
    liked: new Set(),
    saved: new Set(),
    counts: {},
    status: "idle",
    load: async () => {
      if (get().status !== "idle") return;
      set({ status: "loading" });
      const [me, stats] = await Promise.all([
        fetch("/api/me", { cache: "no-store" }).catch(() => null),
        fetch("/api/engagement").catch(() => null),
      ]);
      if (!me || me.status === 401) return set({ status: "signed-out" });
      if (!me.ok) return set({ status: "error" });
      const mine = (await me.json().catch(() => null)) as { liked?: string[]; saved?: string[] } | null;
      const totals = stats?.ok ? ((await stats.json().catch(() => null)) as { counts?: Counts } | null) : null;
      set({
        liked: new Set(mine?.liked ?? []),
        saved: new Set(mine?.saved ?? []),
        counts: totals?.counts ?? {},
        status: "ready",
      });
    },
    toggleLike: (kind, slug) => toggle(kind, slug, "liked"),
    toggleSave: (kind, slug) => toggle(kind, slug, "saved"),
  };
});

/** Compact number: 1.2k, 3.4m. */
export function formatCount(n: number) {
  if (n < 1000) return String(n);
  if (n < 1_000_000) return `${(n / 1000).toFixed(n < 10_000 ? 1 : 0).replace(/\.0$/, "")}k`;
  return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, "")}m`;
}
