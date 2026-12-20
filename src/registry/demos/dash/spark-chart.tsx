/* Copyright (c) 2025 Tremor. Apache License 2.0. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import {
  SparkAreaChart,
  SparkBarChart,
  SparkLineChart,
} from "@/registry/aistack/dash/spark-chart";

const data = [
  { d: 1, v: 74 }, { d: 2, v: 82 }, { d: 3, v: 79 }, { d: 4, v: 91 },
  { d: 5, v: 88 }, { d: 6, v: 97 }, { d: 7, v: 94 }, { d: 8, v: 103 },
  { d: 9, v: 99 }, { d: 10, v: 112 }, { d: 11, v: 108 }, { d: 12, v: 121 },
];

const rows = [
  { name: "ACME", price: "$121.40", change: "+4.2%", up: true, Chart: SparkAreaChart, color: "emerald" as const },
  { name: "Requests", price: "1.2M", change: "+12.8%", up: true, Chart: SparkLineChart, color: "blue" as const },
  { name: "Errors", price: "318", change: "-6.1%", up: false, Chart: SparkBarChart, color: "pink" as const },
];

export default function SparkChartDemo() {
  return (
    <div className="w-full max-w-md divide-y divide-border rounded-xl border border-border bg-background">
      {rows.map(({ name, price, change, up, Chart, color }) => (
        <div key={name} className="flex items-center justify-between gap-4 px-5 py-3.5">
          <span className="w-20 text-sm font-medium text-foreground">{name}</span>
          <Chart data={data} index="d" categories={["v"]} colors={[color]} className="h-8 w-28" />
          <span className="w-16 text-right text-sm tabular-nums text-foreground">{price}</span>
          <span
            className={
              "w-16 rounded px-1.5 py-0.5 text-right text-xs font-medium " +
              (up ? "text-emerald-600 dark:text-emerald-400" : "text-pink-600 dark:text-pink-400")
            }
          >
            {change}
          </span>
        </div>
      ))}
    </div>
  );
}
