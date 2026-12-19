A grid of characters that subtly shift and fade, like a quiet terminal rain.

### When to use

- AI and developer tool heroes
- Background texture for dark sections

### Usage

```tsx
import { GlyphMatrix } from "@/registry/aistack/fx/glyph-matrix"
```

```tsx
<div className="border-border bg-background h-[400px] w-full overflow-hidden rounded-lg border">
  <GlyphMatrix />
</div>
```

### Props

| Prop           | Type     | Default          | Description                                  |
| -------------- | -------- | ---------------- | -------------------------------------------- |
| `glyphs`       | `string` | `"01·•+*/\\<>="` | Characters to randomly pick from.            |
| `cellSize`     | `number` | `14`             | Cell size in pixels and font size.           |
| `mutationRate` | `number` | `0.04`           | Probability a cell mutates each tick.        |
| `interval`     | `number` | `90`             | Tick interval in milliseconds.               |
| `className`    | `string` | `-`              | Classes applied to the canvas element.       |
| `fadeBottom`   | `number` | `0.6`            | Fade strength toward the bottom of the grid. |
| `color`        | `string` | `"#6B7280"`      | Glyph color (any CSS color).                 |

### Notes

The component draws with the `color` prop, which accepts any CSS color (hex, `rgb()`, `hsl()`, `oklch()`, ...) and is normalized through canvas before drawing. For light/dark support, drive `color` from the consumer — e.g. with `next-themes` as shown in the demo above.
