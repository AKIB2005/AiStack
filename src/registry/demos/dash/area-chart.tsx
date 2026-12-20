/* Copyright (c) 2025 Tremor. Apache License 2.0. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import { AreaChart } from "@/registry/aistack/dash/area-chart";

const data = [
  { month: "Jan", Signups: 2890, Upgrades: 1338 },
  { month: "Feb", Signups: 2756, Upgrades: 1503 },
  { month: "Mar", Signups: 3322, Upgrades: 1894 },
  { month: "Apr", Signups: 3470, Upgrades: 2108 },
  { month: "May", Signups: 3475, Upgrades: 2012 },
  { month: "Jun", Signups: 3129, Upgrades: 2326 },
  { month: "Jul", Signups: 3490, Upgrades: 2588 },
  { month: "Aug", Signups: 3920, Upgrades: 2711 },
];

export default function AreaChartDemo() {
  return (
    <div className="w-full max-w-lg rounded-xl border border-border bg-background p-5">
      <p className="text-sm text-muted-foreground">Monthly signups</p>
      <p className="text-2xl font-semibold text-foreground">27,452</p>
      <AreaChart
        className="mt-4 h-60"
        data={data}
        index="month"
        categories={["Signups", "Upgrades"]}
        colors={["blue", "violet"]}
        valueFormatter={(n) => Intl.NumberFormat("en-US").format(n)}
        yAxisWidth={44}
      />
    </div>
  );
}
