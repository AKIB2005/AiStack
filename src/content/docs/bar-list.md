### When to use

Use it for ranked lists: top pages, referrers, countries or products, where the label matters as much as the number.

### Usage

Each item needs `name` and `value`, and can have `key` and `href`. `sortOrder` is `descending` by default. Pass `onValueChange` to turn rows into buttons.

```tsx
<BarList data={[{ name: "/pricing", value: 1843 }, { name: "/docs", value: 1290 }]} />
```
