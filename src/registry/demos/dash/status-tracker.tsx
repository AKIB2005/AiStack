/* Copyright (c) 2025 Tremor. Apache License 2.0. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import { Tracker } from "@/registry/aistack/dash/status-tracker";

const down = new Set([11, 37]);
const degraded = new Set([12, 22, 23, 38]);
const data = Array.from({ length: 45 }, (_, i) => {
  if (down.has(i)) return { color: "bg-red-600", tooltip: "Downtime" };
  if (degraded.has(i)) return { color: "bg-amber-500", tooltip: "Degraded" };
  return { color: "bg-emerald-600", tooltip: "Operational" };
});

export default function StatusTrackerDemo() {
  return (
    <div className="w-full max-w-md rounded-xl border border-border bg-background p-5">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-foreground">api.example.com</span>
        <span className="text-muted-foreground">99.2% uptime</span>
      </div>
      <Tracker className="mt-3 h-8" data={data} hoverEffect />
      <div className="mt-2 flex justify-between text-xs text-muted-foreground">
        <span>45 days ago</span>
        <span>Today</span>
      </div>
    </div>
  );
}
