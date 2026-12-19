A canvas grid of small squares that flicker at random, like a dim LED panel.

### When to use

- Ambient hero backgrounds
- AI or data themed sections

### Usage

```tsx
import { FlickeringGrid } from "@/components/ui/flickering-grid"
```

```tsx
<FlickeringGrid />
```

### Props

| Prop            | Type     | Default          | Description                           |
| --------------- | -------- | ---------------- | ------------------------------------- |
| `squareSize`    | `number` | `4`              | Size of each square in the grid       |
| `gridGap`       | `number` | `6`              | Gap between squares in the grid       |
| `flickerChance` | `number` | `0.3`            | Probability of a square flickering    |
| `color`         | `string` | `"rgb(0, 0, 0)"` | Color of the squares                  |
| `width`         | `number` | `-`              | Width of the canvas                   |
| `height`        | `number` | `-`              | Height of the canvas                  |
| `className`     | `string` | `-`              | Additional CSS classes for the canvas |
| `maxOpacity`    | `number` | `0.3`            | Maximum opacity of the squares        |
