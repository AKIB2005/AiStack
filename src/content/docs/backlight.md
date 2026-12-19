Adds a blurred glow behind an image, video or SVG using its own colors.

### When to use

- Album art, screenshots and product shots
- Making media pop on dark backgrounds

### Usage

```tsx
import { Backlight } from "@/components/ui/backlight"
```

```tsx
<Backlight>
  <img src="/images/cover.png" />
</Backlight>
```

### Props

| Prop        | Type                 | Default | Description                                                        |
| ----------- | -------------------- | ------- | ------------------------------------------------------------------ |
| `blur`      | `number`             | `20`    | The blur intensity of the backlight glow effect.                   |
| `children`  | `React.ReactElement` | `-`     | The video, image, or SVG element to apply the backlight effect to. |
| `className` | `string`             | `-`     | Additional class names for the wrapper div.                        |
