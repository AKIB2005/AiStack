Wide SVG section bands, zigzag trims and ornamental frames to separate sections.

### When to use

- SVG Bands is a set of React SVG components for shadcn/ui
- Use them as dividers between landing page sections, hero bottoms, or footer edges, with flip options for orientation

### Usage

Use preset components for common silhouettes, or **`BandShape`** with your own closed **`path`** and **`viewBox`**. Several exports expose **path builder functions** (`castleWallBandPath`, `zigzagSawtoothBandPath`) if you need different merlon or tooth counts without duplicating geometry.

```tsx
import {
  TopBandSteepRightSvg,
  BandShape,
  castleWallBandPath,
} from "@/components/ui/svg-bands";

export function SectionDivider() {
  return (
    <div className="text-foreground/30 w-full">
      <TopBandSteepRightSvg />
    </div>
  );
}

export function CustomBattlement() {
  return (
    <BandShape
      viewBox="0 0 2400 180"
      path={castleWallBandPath(8)}
      title="Eight-tooth battlement"
    />
  );
}
```

#### `BandShape` props

| Prop | Type | Default |
| --- | --- | --- |
| `path` | `string` | (required) |
| `viewBox` | `string` | (required) |
| `flip` | `"none"` \| `"vertical"` \| `"horizontal"` \| `"both"` | `"none"` |
| `className` | `string` | — |
| `title` | `string` | `"Decorative section shape"` |

Preset components are mostly **`className` only**; **`ZigzagSawtoothBandSvg`** accepts optional **`teeth`** (default `12`, must be ≥ 2).

#### Path helpers

| Export | Notes |
| --- | --- |
| `castleWallBandPath(n)` | `n` ≥ 1 merlons along the 2400-wide grid |
| `zigzagSawtoothBandPath(n)` | `n` ≥ 2 teeth; pairs with default zigzag viewBox height |

### Notes

- Ornamental exports (`DualSideNotchFrameSvg`, `WavyBottomEdgeSvg`, `CenterTabTopBandSvg`) bundle responsive Tailwind classes for small breakpoints; override with `className` if needed.
- **`BottomBandSteepRightSvg`** already applies a vertical flip so the steep geometry reads as a footer trim.
