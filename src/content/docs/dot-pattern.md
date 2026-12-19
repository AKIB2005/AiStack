A configurable SVG dot grid background, with an optional glowing variant.

### When to use

- Quiet texture behind content
- Masked fades in hero sections

### Usage

```tsx
import { DotPattern } from "@/components/ui/dot-pattern"
```

```tsx
<div className="relative h-[500px] w-full overflow-hidden">
  <DotPattern />
</div>
```

### Props

#### Dot Pattern

| Prop        | Type      | Default | Description                                  |
| ----------- | --------- | ------- | -------------------------------------------- |
| `width`     | `any`     | `16`    | Width of the dot pattern                     |
| `height`    | `any`     | `16`    | Height of the dot pattern                    |
| `x`         | `any`     | `0`     | X position of the dot                        |
| `y`         | `any`     | `0`     | Y position of the dot                        |
| `cx`        | `any`     | `1`     | X position of the circle                     |
| `cy`        | `any`     | `1`     | Y position of the circle                     |
| `cr`        | `any`     | `1`     | Radius of the circle                         |
| `className` | `string`  | `-`     | Class name of the dot pattern                |
| `glow`      | `boolean` | `false` | Activates the glow effect in the dot pattern |
