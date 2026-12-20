### When to use

Use it to show where a single value sits on a scale with named ranges, such as a credit score, health score or storage split.

### Usage

`values` are the widths of each segment, and `colors` their colors in order. `marker` places a thin pin at `marker.value` with an optional tooltip. `showLabels` prints the running totals under the bar.

```tsx
<CategoryBar values={[40, 30, 20, 10]} marker={{ value: 74, tooltip: "742" }} />
```
