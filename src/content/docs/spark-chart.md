### When to use

Use it for a trend next to a number: inside table rows, KPI tiles or lists, where axes would be noise.

### Usage

The file exports `SparkAreaChart`, `SparkLineChart` and `SparkBarChart`. They take the same `data`, `index` and `categories` props as the full charts. Give them a small size with `className`.

```tsx
<SparkAreaChart data={data} index="day" categories={["price"]} className="h-8 w-28" />
```
