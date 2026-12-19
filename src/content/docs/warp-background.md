A perspective grid tunnel with light beams streaking toward the viewer, wrapped around any content.

### When to use

- Hero cards or CTAs that need a sense of speed
- Highlighting one block on an otherwise calm page

### Usage

```tsx
import { WarpBackground } from "@/components/ui/warp-background"
```

```tsx
<WarpBackground>
  <div className="w-80">
    <p>Warp Background</p>
    <p>This is a component that creates a warp background effect.</p>
  </div>
</WarpBackground>
```

### Props

| Prop           | Type              | Default           | Description                                     |
| -------------- | ----------------- | ----------------- | ----------------------------------------------- |
| `children`     | `React.ReactNode` | `-`               | The content to be put inside the warp animation |
| `perspective`  | `number`          | `100`             | The perspective of the warp animation           |
| `beamsPerSide` | `number`          | `3`               | The number of beams per side                    |
| `beamSize`     | `number`          | `5`               | The size of the beams                           |
| `beamDelayMax` | `number`          | `3`               | The maximum delay of the beams                  |
| `beamDelayMin` | `number`          | `0`               | The minimum delay of the beams                  |
| `beamDuration` | `number`          | `3`               | The duration of the beams                       |
| `gridColor`    | `string`          | `"var(--border)"` | The color of the grid lines                     |
