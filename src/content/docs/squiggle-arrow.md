A hand-drawn squiggly arrow in several directions, sizes and styles.

### When to use

- SquiggleArrow is a React SVG component for shadcn/ui
- Use it to point at a call to action, annotate screenshots, or add informal callouts to landing pages and product walkthroughs

### Usage

```tsx
import SquigglyArrow from "@/components/ui/squiggle-arrow";
```

#### Basic Usage

```tsx
<SquigglyArrow />
```

### Props

#### SquigglyArrow Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `width` | `number` | `200` | Width of the SVG arrow |
| `height` | `number` | `100` | Height of the SVG arrow |
| `strokeWidth` | `number` | `2.5` | Thickness of the arrow stroke |
| `className` | `string` | - | Additional CSS classes |
| `direction` | `"right" \| "left" \| "up" \| "down"` | `"right"` | Direction the arrow points |
| `variant` | `"wavy" \| "bouncy" \| "smooth"` | `"wavy"` | Visual style of the squiggle pattern |
