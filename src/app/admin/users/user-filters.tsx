"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Select } from "../_components/fields";

export function UserFilters({ counts }: { counts: { all: number; admins: number; banned: number; active: number } }) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const [q, setQ] = useState(sp.get("q") ?? "");
  const status = sp.get("status") ?? "";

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

  const tabs: [string, string, number][] = [
    ["", "All", counts.all],
    ["active", "Active this week", counts.active],
    ["admin", "Admins", counts.admins],
    ["banned", "Banned", counts.banned],
  ];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {tabs.map(([id, label, n]) => (
          <button
            key={id || "all"}
            type="button"
            onClick={() => update({ status: id })}
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-sm font-medium transition",
              status === id ? "border-fg bg-fg text-bg" : "border-line bg-surface text-dim hover:text-fg",
            )}
          >
            {label}
            <span className="text-xs tabular-nums opacity-70">{n.toLocaleString("en-US")}</span>
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <div className="relative min-w-56 flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-subtle" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by name or email…"
            aria-label="Search users"
            className="h-9 w-full rounded-lg border border-line bg-surface pl-9 pr-3 text-sm outline-none focus:border-brand"
          />
        </div>
        <Select aria-label="Sign-in method" value={sp.get("provider") ?? ""} onChange={(e) => update({ provider: e.target.value })} className="w-auto bg-surface">
          <option value="">Google and GitHub</option>
          <option value="google">Google</option>
          <option value="github">GitHub</option>
        </Select>
        <Select aria-label="Sort" value={sp.get("sort") ?? ""} onChange={(e) => update({ sort: e.target.value })} className="w-auto bg-surface">
          <option value="">Newest first</option>
          <option value="active">Recently active</option>
          <option value="engaged">Most engaged</option>
          <option value="name">Name A–Z</option>
        </Select>
      </div>
    </div>
  );
}
