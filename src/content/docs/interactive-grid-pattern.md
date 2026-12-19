An SVG grid whose squares light up as the pointer moves across them.

### When to use

- Hero backgrounds that respond to the visitor
- Playful empty areas

### Usage

```tsx
import { InteractiveGridPattern } from "@/components/ui/interactive-grid-pattern"
```

```tsx
<div className="relative h-[500px] w-full overflow-hidden">
  <InteractiveGridPattern />
</div>
```

### Props

| Prop               | Type               | Default   | Description                                                                                   |
| ------------------ | ------------------ | --------- | --------------------------------------------------------------------------------------------- |
| `width`            | `number`           | `40`      | Width of each square in the grid                                                              |
| `height`           | `number`           | `40`      | Height of each square in the grid                                                             |
| `squares`          | `[number, number]` | `[24,24]` | Number of squares in the grid. First number is horizontal squares, second is vertical squares |
| `className`        | `string`           | `-`       | Class name applied to the grid container                                                      |
| `squaresClassName` | `string`           | `-`       | Class name applied to individual squares in the grid                                          |
