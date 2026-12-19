Wraps a button or link so clicking it bursts particles from the pointer.

### When to use

- Like buttons and playful CTAs
- Easter eggs

### Usage

```tsx
import { CoolMode } from "@/components/ui/cool-mode"
```

```tsx
<CoolMode>
  <button>Click me</button>
</CoolMode>
```

### Props

| Prop            | Type     | Default    | Description                            |
| --------------- | -------- | ---------- | -------------------------------------- |
| `particle`      | `String` | `"circle"` | The particle URL for a custom particle |
| `size`          | `Number` | `Varies`   | Size of the particle                   |
| `particleCount` | `Number` | `Varies`   | The number of particles to generate    |
| `speedHorz`     | `Number` | `Varies`   | Horizontal speed of the particles      |
| `speedUp`       | `Number` | `Varies`   | Upward speed of the particles          |
