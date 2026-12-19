An SVG fractal-noise layer for subtle film grain over gradients and surfaces.

### When to use

- Flat gradients that look too digital
- Cards and heroes that need tactile texture

### Usage

`NoiseTexture` renders a full-size `svg` (absolute, inset 0). Put it inside a `relative` container and layer content above with `z-10` when needed.

```tsx
import { NoiseTexture } from "@/components/ui/noise-texture"
```

```tsx
<div className="relative h-64 overflow-hidden rounded-lg border">
  <NoiseTexture />
</div>
```

### Props

`NoiseTextureProps` extends React’s `ComponentProps<"svg">`. Besides standard SVG attributes, these props are supported:

#### NoiseTexture

| Prop           | Type     | Default | Description                                 |
| -------------- | -------- | ------- | ------------------------------------------- |
| `className`    | `string` | —       | Merged onto the root `svg` (via `cn`)       |
| `frequency`    | `number` | `0.4`   | `baseFrequency` for `feTurbulence`          |
| `octaves`      | `number` | `6`     | `numOctaves` for `feTurbulence`             |
| `slope`        | `number` | `0.15`  | Linear slope per channel after desaturation |
| `noiseOpacity` | `number` | `0.6`   | Opacity of the noise `rect`                 |
