### When to use

Use it for trends where exact values matter more than volume, such as latency, prices or conversion over time.

### Usage

Pass `data`, `index` and `categories`. `connectNulls` draws across gaps, `startEndOnly` shows just the first and last x label, and `xAxisLabel` / `yAxisLabel` add axis titles. A `customTooltip` component replaces the default tooltip.

```tsx
<LineChart data={data} index="day" categories={["p50", "p95"]} valueFormatter={(n) => `${n} ms`} />
```
