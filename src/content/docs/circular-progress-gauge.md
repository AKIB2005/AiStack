A circular gauge that animates to a value and shows the percentage in the middle.

### When to use

- Upload, quota and goal progress
- Dashboard KPI rings

### Usage

```tsx
import { AnimatedCircularProgressBar } from "@/components/ui/circular-progress-gauge"
```

```tsx
<AnimatedCircularProgressBar
  gaugePrimaryColor="rgb(79 70 229)"
  gaugeSecondaryColor="rgba(0, 0, 0, 0.1)"
/>
```

### Props

| Prop                  | Type     | Default | Description                                   |
| --------------------- | -------- | ------- | --------------------------------------------- |
| `className`           | `string` | `-`     | The class name to be applied to the component |
| `max`                 | `number` | `100`   | The maximum value of the gauge                |
| `min`                 | `number` | `0`     | The minimum value of the gauge                |
| `value`               | `number` | `0`     | The current value of the gauge                |
| `gaugePrimaryColor`   | `string` | `-`     | The primary color of the gauge                |
| `gaugeSecondaryColor` | `string` | `-`     | The secondary color of the gauge              |
