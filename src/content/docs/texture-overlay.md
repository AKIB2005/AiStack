CSS-only texture overlays like dots, grid, noise and lines for any background.

### When to use

- Texture Overlay is a React component for shadcn/ui built on pure CSS gradients
- Use it to add subtle texture to hero backgrounds, cards, and section dividers

### Usage

```tsx
import { TextureOverlay } from "@/components/ui/texture-overlay";
```

#### Basic Usage

```tsx
<TextureOverlay texture="dots" />
<TextureOverlay texture="grid" opacity={0.5} />
<TextureOverlay texture="none" />
```

### Props

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `texture` | `TextureType` | - | The type of texture pattern to display |
| `opacity` | `number` | `defaultOpacities[texture]` | The opacity of the texture overlay (0-1) |
| `className` | `string` | - | Additional CSS classes to apply |

#### TextureType

The `TextureType` union includes the following options:

- `"dots"` - Small circular dots pattern
- `"grid"` - Grid lines pattern
- `"noise"` - Random noise pattern
- `"crosshatch"` - Crosshatch pattern
- `"diagonal"` - Diagonal lines pattern
- `"radialDots"` - Radial dots from center
- `"scatteredDots"` - Scattered dots pattern
- `"halftone"` - Halftone dots pattern
- `"triangular"` - Triangular pattern
- `"chevron"` - Chevron pattern
- `"paperGrain"` - Paper grain texture
- `"horizontalLines"` - Horizontal lines
- `"verticalLines"` - Vertical lines
- `"none"` - No texture (component returns null)

### Accessibility

The component is designed to be accessible:

- Uses `pointer-events-none` to ensure it doesn't interfere with user interactions
- Positioned absolutely to not affect document flow
- Can be safely used as decorative elements
