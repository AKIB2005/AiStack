/* Copyright (c) 2025 Tremor. Apache License 2.0. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import { CategoryBar } from "@/registry/aistack/dash/category-bar";

export default function CategoryBarDemo() {
  return (
    <div className="w-full max-w-md space-y-8 rounded-xl border border-border bg-background p-6">
      <div>
        <p className="mb-3 flex justify-between text-sm">
          <span className="text-muted-foreground">Credit score</span>
          <span className="font-medium text-foreground">742</span>
        </p>
        <CategoryBar
          values={[40, 30, 20, 10]}
          colors={["pink", "amber", "emerald", "blue"]}
          marker={{ value: 74, tooltip: "742 · Good", showAnimation: true }}
        />
      </div>
      <div>
        <p className="mb-3 text-sm text-muted-foreground">Storage used</p>
        <CategoryBar
          values={[52, 18, 30]}
          colors={["violet", "cyan", "gray"]}
          showLabels={false}
        />
        <div className="mt-2 flex gap-4 text-xs text-muted-foreground">
          <span>Media 52%</span>
          <span>Docs 18%</span>
          <span>Free 30%</span>
        </div>
      </div>
    </div>
  );
}
