### When to use

Use it for a part-to-whole split with a few slices, such as traffic sources or plan mix. Prefer a bar list when there are more than six or seven parts.

### Usage

`category` is the key for slice names and `value` the key for sizes. `variant` is `donut` (default) or `pie`. `showLabel` prints the total, or your own `label`, in the middle of the donut. `onValueChange` lets people click a slice to select it.

```tsx
<DonutChart data={data} category="source" value="visits" showLabel />
```
