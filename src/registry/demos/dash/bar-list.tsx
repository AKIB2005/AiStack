/* Copyright (c) 2025 Tremor. Apache License 2.0. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import { BarList } from "@/registry/aistack/dash/bar-list";

const data = [
  { name: "/pricing", value: 1843 },
  { name: "/docs/getting-started", value: 1290 },
  { name: "/blog/launch-week", value: 874 },
  { name: "/changelog", value: 512 },
  { name: "/careers", value: 237 },
];

export default function BarListDemo() {
  return (
    <div className="w-full max-w-md rounded-xl border border-border bg-background p-5">
      <div className="mb-3 flex justify-between text-xs font-medium text-muted-foreground">
        <span>Top pages</span>
        <span>Visitors</span>
      </div>
      <BarList
        data={data}
        valueFormatter={(n) => n.toLocaleString("en-US")}
        onValueChange={() => {}}
      />
    </div>
  );
}
