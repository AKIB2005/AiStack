### When to use

- Feature cards, posters and product shots

### Usage

```tsx
import { Tilt } from "@/components/ui/tilt";

<Tilt rotationFactor={8} isRevese>
  <img src="/poster.jpg" alt="" />
</Tilt>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| rotationFactor | `number` | `15` | Max tilt in degrees |
| isRevese | `boolean` | `false` | Tilt away from the pointer |
| springOptions | `SpringOptions` |  | Tilt spring |
| style | `MotionStyle` |  | Styles on the motion div |
