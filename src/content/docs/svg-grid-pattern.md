A configurable SVG grid background with optional highlighted squares.

### When to use

- Subtle structure behind hero sections
- Technical or developer-focused pages

### Usage

```tsx
import { GridPattern } from "@/components/ui/svg-grid-pattern"
```

```tsx
<div className="relative h-[500px] w-full overflow-hidden">
  <GridPattern />
</div>
```

### Props

#### GridPattern

| Prop              | Type     | Default | Description                                   |
| ----------------- | -------- | ------- | --------------------------------------------- |
| `width`           | `number` | `40`    | Width of the pattern                          |
| `height`          | `number` | `40`    | Height of the pattern                         |
| `x`               | `number` | `-1`    | X offset of the pattern                       |
| `y`               | `number` | `-1`    | Y offset of the pattern                       |
| `squares`         | `number` | `[]`    | X Y coordinates of filled squares as 2D array |
| `strokeDasharray` | `string` | `0`     | Stroke dash array for the pattern             |
