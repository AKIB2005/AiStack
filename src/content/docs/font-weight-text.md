Letters that grow bolder as the cursor approaches them.

### Usage

```tsx showLineNumbers
import { FontWeightText } from "@/components/ui/font-weight-text"
```

```tsx showLineNumbers
<FontWeightText text="Let's Go" />
```

### Customization Example

```tsx showLineNumbers
<FontWeightText
  text="Let's Go"
  fontSize={60}
  className="text-cyan-200"
  minWeight={100}
  maxWeight={900}
  animationDuration={2}
  delayMultiplier={0.1}
/>
```

### Props

| Prop                | Type     | Default | Description                                        |
| ------------------- | -------- | ------- | -------------------------------------------------- |
| `text`              | `string` | `-`     | The text to display with font weight animation     |
| `className`         | `string` | `""`    | Additional CSS classes to apply to the container   |
| `fontSize`          | `number` | `150`   | Font size in pixels                                |
| `minWeight`         | `number` | `0`     | Minimum font weight value                          |
| `maxWeight`         | `number` | `840`   | Maximum font weight value                          |
| `animationDuration` | `number` | `1.5`   | Duration of the breathing animation in seconds     |
| `delayMultiplier`   | `number` | `0.25`  | Delay multiplier for staggered character animation |
