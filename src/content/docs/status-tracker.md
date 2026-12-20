### When to use

Use it for uptime history, daily job results or any per-day status where the pattern matters more than any single day.

### Usage

`data` is a list of blocks, each with a Tailwind background class in `color` and an optional `tooltip` shown on hover. `hoverEffect` dims a block under the pointer.

```tsx
<Tracker data={days.map((d) => ({ color: d.ok ? "bg-emerald-600" : "bg-red-600", tooltip: d.label }))} />
```
