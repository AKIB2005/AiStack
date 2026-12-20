### When to use

Use it for a metric over time where the filled area helps show volume, such as signups, revenue or traffic. Pick `type="stacked"` to show how series add up, or `"percent"` to compare shares.

### Usage

Pass rows of `data`, the key that holds the x value as `index`, and the keys to plot as `categories`. Colors come from a fixed palette (`blue`, `emerald`, `violet`, `amber`, `gray`, `cyan`, `pink`, `lime`, `fuchsia`) and are assigned in order unless you pass `colors`. `fill` can be `gradient`, `solid` or `none`. `onValueChange` makes points and legend items clickable.

```tsx
<AreaChart
  className="h-72"
  data={data}
  index="date"
  categories={["Signups", "Upgrades"]}
  colors={["blue", "violet"]}
  valueFormatter={(n) => n.toLocaleString()}
/>
```
