"use client";

import { create } from "zustand";
import type { Kind } from "@/content/types";

const key = (kind: Kind, slug: string) => `${kind}/${slug}`;

interface SavedState {
  /** "kind/slug" keys of everything the user saved. */
  keys: Set<string>;
  status: "idle" | "loading" | "ready" | "signed-out" | "error";
  load: () => Promise<void>;
  isSaved: (kind: Kind, slug: string) => boolean;
  toggle: (kind: Kind, slug: string) => Promise<void>;
}

/** Saved items, loaded once per visit and updated optimistically. */
export const useSaved = create<SavedState>((set, get) => ({
  keys: new Set(),
  status: "idle",
  load: async () => {
    if (get().status !== "idle") return;
    set({ status: "loading" });
    const res = await fetch("/api/saves", { cache: "no-store" }).catch(() => null);
    if (!res || res.status === 401) return set({ status: "signed-out" });
    if (!res.ok) return set({ status: "error" });
    const data = (await res.json().catch(() => null)) as { items?: { kind: Kind; slug: string }[] } | null;
    const items = data?.items ?? [];
    set({ keys: new Set(items.map((i) => key(i.kind, i.slug))), status: "ready" });
  },
  isSaved: (kind, slug) => get().keys.has(key(kind, slug)),
  toggle: async (kind, slug) => {
    const k = key(kind, slug);
    const wasSaved = get().keys.has(k);
    const next = new Set(get().keys);
    if (wasSaved) next.delete(k);
    else next.add(k);
    set({ keys: next });
    const res = await fetch("/api/saves", {
      method: wasSaved ? "DELETE" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, slug }),
    }).catch(() => null);
    if (!res?.ok) {
      // Roll back if the server did not accept the change.
      const rollback = new Set(get().keys);
      if (wasSaved) rollback.add(k);
      else rollback.delete(k);
      set({ keys: rollback });
    }
  },
}));
