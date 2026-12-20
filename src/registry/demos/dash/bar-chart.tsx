/* Copyright (c) 2025 Tremor. Apache License 2.0. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import { BarChart } from "@/registry/aistack/dash/bar-chart";

const data = [
  { week: "W1", Desktop: 412, Mobile: 263 },
  { week: "W2", Desktop: 385, Mobile: 301 },
  { week: "W3", Desktop: 468, Mobile: 344 },
  { week: "W4", Desktop: 502, Mobile: 389 },
  { week: "W5", Desktop: 455, Mobile: 420 },
  { week: "W6", Desktop: 531, Mobile: 466 },
];

export default function BarChartDemo() {
  return (
    <div className="w-full max-w-lg rounded-xl border border-border bg-background p-5">
      <p className="text-sm text-muted-foreground">Active sessions by device</p>
      <BarChart
        className="mt-4 h-64"
        data={data}
        index="week"
        categories={["Desktop", "Mobile"]}
        colors={["blue", "cyan"]}
        type="stacked"
        yAxisWidth={40}
        onValueChange={() => {}}
      />
    </div>
  );
}
