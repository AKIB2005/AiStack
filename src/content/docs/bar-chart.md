### When to use

Use it to compare values across a handful of categories or periods. Set `layout="vertical"` when labels are long.

### Usage

Same data shape as the other charts: `data`, `index` and `categories`. `type` switches between grouped (`default`), `stacked` and `percent`. With `onValueChange`, clicking a bar selects it and dims the others; clicking again clears it.

```tsx
<BarChart data={data} index="week" categories={["Desktop", "Mobile"]} type="stacked" />
```
