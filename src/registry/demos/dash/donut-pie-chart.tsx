/* Copyright (c) 2025 Tremor. Apache License 2.0. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import { useState } from "react";

import { DonutChart } from "@/registry/aistack/dash/donut-pie-chart";

const data = [
  { source: "Organic", visits: 4820 },
  { source: "Referral", visits: 2310 },
  { source: "Social", visits: 1740 },
  { source: "Email", visits: 980 },
  { source: "Paid", visits: 640 },
];
const colors = ["blue", "violet", "cyan", "amber", "pink"] as const;
const swatches = ["bg-blue-500", "bg-violet-500", "bg-cyan-500", "bg-amber-500", "bg-pink-500"];

export default function DonutPieChartDemo() {
  const [selected, setSelected] = useState<string | null>(null);
  return (
    <div className="flex w-full max-w-md flex-col items-center gap-6 rounded-xl border border-border bg-background p-6 sm:flex-row">
      <DonutChart
        className="h-40 w-40"
        data={data}
        category="source"
        value="visits"
        colors={[...colors]}
        valueFormatter={(n) => Intl.NumberFormat("en-US").format(n)}
        showLabel
        onValueChange={(v) => setSelected(v ? String(v.source) : null)}
      />
      <ul className="w-full space-y-1.5 text-sm">
        {data.map((d, i) => (
          <li
            key={d.source}
            className={
              "flex items-center justify-between gap-3 transition-opacity " +
              (selected && selected !== d.source ? "opacity-40" : "")
            }
          >
            <span className="flex items-center gap-2 text-muted-foreground">
              <span className={`size-2.5 rounded-sm ${swatches[i]}`} />
              {d.source}
            </span>
            <span className="font-medium tabular-nums text-foreground">
              {d.visits.toLocaleString("en-US")}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
