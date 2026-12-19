A canvas of drifting particles that gently move away from the pointer.

### When to use

- Hero backgrounds with depth
- Starfield-style decoration

### Usage

```tsx
import { Particles } from "@/components/ui/particles"
```

```tsx
<div className="relative h-[500px] w-full overflow-hidden">
  <Particles />
</div>
```

### Props

| Prop        | Type      | Default   | Description                      |
| ----------- | --------- | --------- | -------------------------------- |
| `className` | `string`  | `-`       | The class name for the component |
| `quantity`  | `number`  | `100`     | The number of particles          |
| `staticity` | `number`  | `50`      | The staticity of the particles   |
| `ease`      | `number`  | `50`      | The ease of the particles        |
| `size`      | `number`  | `0.4`     | The size of the particles        |
| `refresh`   | `boolean` | `false`   | Whether to refresh the particles |
| `color`     | `string`  | `#ffffff` | The color of the particles       |
| `vx`        | `number`  | `0`       | The x velocity of the particles  |
| `vy`        | `number`  | `0`       | The y velocity of the particles  |
