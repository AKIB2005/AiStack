A light glare that pans across text so it seems to shimmer.

### When to use

- Announcement pills above a hero
- Subtle emphasis on a single line

### Usage

```tsx
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text"
```

```tsx
<AnimatedShinyText>Hello</AnimatedShinyText>
```

### Props

| Prop           | Type     | Default | Description                                  |
| -------------- | -------- | ------- | -------------------------------------------- |
| `children`     | `node`   | `-`     | The text to be shimmered.                    |
| `className`    | `string` | `-`     | The class name to be applied to the shimmer. |
| `shimmerWidth` | `number` | `100`   | The width of the shimmer in pixels.          |
