"use client";

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";

export interface TrendPoint {
  day: string;
  signups: number;
  active: number;
  views: number;
}

const config = {
  views: { label: "Item views", color: "#7c3aed" },
  active: { label: "Active users", color: "#3b82f6" },
  signups: { label: "Sign-ups", color: "#10b981" },
} satisfies ChartConfig;

/** Daily sign-ups, active users and item views. */
export function TrendChart({ data }: { data: TrendPoint[] }) {
  return (
    <ChartContainer config={config} className="aspect-auto h-72 w-full">
      <AreaChart data={data} margin={{ left: -16, right: 8, top: 8 }}>
        <defs>
          {Object.entries(config).map(([key, { color }]) => (
            <linearGradient key={key} id={`fill-${key}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.28} />
              <stop offset="95%" stopColor={color} stopOpacity={0.02} />
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis
          dataKey="day"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          minTickGap={28}
          tickFormatter={(v: string) => new Date(`${v}T00:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
        />
        <YAxis tickLine={false} axisLine={false} allowDecimals={false} width={40} />
        <ChartTooltip
          content={<ChartTooltipContent labelFormatter={(v) => new Date(`${v}T00:00:00`).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })} />}
        />
        <ChartLegend content={<ChartLegendContent />} />
        <Area dataKey="views" type="monotone" stroke="var(--color-views)" fill="url(#fill-views)" strokeWidth={2} />
        <Area dataKey="active" type="monotone" stroke="var(--color-active)" fill="url(#fill-active)" strokeWidth={2} />
        <Area dataKey="signups" type="monotone" stroke="var(--color-signups)" fill="url(#fill-signups)" strokeWidth={2} />
      </AreaChart>
    </ChartContainer>
  );
}
