/* Copyright (c) 2025 Tremor. Apache License 2.0. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import { LineChart } from "@/registry/aistack/dash/line-chart";

const data = [
  { day: "Mon", "p50 latency": 182, "p95 latency": 410 },
  { day: "Tue", "p50 latency": 176, "p95 latency": 385 },
  { day: "Wed", "p50 latency": 191, "p95 latency": 462 },
  { day: "Thu", "p50 latency": 168, "p95 latency": 371 },
  { day: "Fri", "p50 latency": 172, "p95 latency": 398 },
  { day: "Sat", "p50 latency": 151, "p95 latency": 322 },
  { day: "Sun", "p50 latency": 149, "p95 latency": 315 },
];

export default function LineChartDemo() {
  return (
    <div className="w-full max-w-lg rounded-xl border border-border bg-background p-5">
      <p className="text-sm text-muted-foreground">API response time</p>
      <LineChart
        className="mt-4 h-64"
        data={data}
        index="day"
        categories={["p50 latency", "p95 latency"]}
        colors={["emerald", "amber"]}
        valueFormatter={(n) => `${n} ms`}
        yAxisWidth={52}
        onValueChange={() => {}}
      />
    </div>
  );
}
