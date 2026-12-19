Text filled with a gradient that flows continuously.

### When to use

- Announcement badges and key phrases
- Brand words in headings

### Usage

```tsx
import { AnimatedGradientText } from "@/components/ui/gradient-flow-text"
```

```tsx
<AnimatedGradientText>Animated Gradient Text</AnimatedGradientText>
```

### Props

| Prop        | Type     | Default     | Description                            |
| ----------- | -------- | ----------- | -------------------------------------- |
| `children`  | `node`   | `-`         | The children passed into the component |
| `className` | `string` | `-`         | The class name to be applied           |
| `speed`     | `number` | `1`         | The speed of the gradient animation    |
| `colorFrom` | `string` | `"#ffaa40"` | The starting color of the gradient     |
| `colorTo`   | `string` | `"#9c40ff"` | The ending color of the gradient       |
