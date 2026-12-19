A card with an animated neon gradient border and a matching blurred glow.

### When to use

- Highlighting a featured plan or announcement
- Dark themes that can carry a bright accent

### Usage

```tsx
import { NeonGradientCard } from "@/components/ui/neon-gradient-card"
```

```tsx
<NeonGradientCard>
  <div className="p-4">
    <p>Hello</p>
    <span>Hover me</span>
  </div>
</NeonGradientCard>
```

### Props

| Prop           | Type        | Default                                             | Description                                   |
| -------------- | ----------- | --------------------------------------------------- | --------------------------------------------- |
| `className`    | `string`    | `-`                                                 | The class name to be applied to the component |
| `children`     | `ReactNode` | `-`                                                 | Children elements                             |
| `borderSize`   | `number`    | `2`                                                 | The size of the border                        |
| `borderRadius` | `number`    | `20`                                                | The size of the radius                        |
| `neonColors`   | `object`    | `{ firstColor: "#ff00aa", secondColor: "#00FFF1" }` | The colors of the neon gradient               |
