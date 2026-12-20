/* Copyright (c) 2025 Tremor. Apache License 2.0. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import { ComboChart } from "@/registry/aistack/dash/combo-chart";

const data = [
  { month: "Jan", Revenue: 42000, "Conversion rate": 2.1 },
  { month: "Feb", Revenue: 45800, "Conversion rate": 2.4 },
  { month: "Mar", Revenue: 51200, "Conversion rate": 2.6 },
  { month: "Apr", Revenue: 49700, "Conversion rate": 2.3 },
  { month: "May", Revenue: 56300, "Conversion rate": 2.9 },
  { month: "Jun", Revenue: 61900, "Conversion rate": 3.2 },
];

export default function ComboChartDemo() {
  return (
    <div className="w-full max-w-lg rounded-xl border border-border bg-background p-5">
      <p className="text-sm text-muted-foreground">Revenue and conversion</p>
      <ComboChart
        className="mt-4 h-64"
        data={data}
        index="month"
        enableBiaxial
        barSeries={{
          categories: ["Revenue"],
          colors: ["blue"],
          valueFormatter: (n) => `$${(n / 1000).toFixed(0)}k`,
          yAxisWidth: 48,
        }}
        lineSeries={{
          categories: ["Conversion rate"],
          colors: ["amber"],
          showYAxis: true,
          valueFormatter: (n) => `${n.toFixed(1)}%`,
          yAxisWidth: 40,
        }}
      />
    </div>
  );
}
