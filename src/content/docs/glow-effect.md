### When to use

- Making one call to action or pricing card stand out
- Ambient color behind hero elements

### Usage

```tsx
import { GlowEffect } from "@/components/ui/glow-effect";

<div className="relative">
  <GlowEffect mode="colorShift" blur="soft" />
  <button className="relative">Explore</button>
</div>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| colors | `string[]` | `4 bright colors` | Glow colors |
| mode | `'rotate' \| 'pulse' \| 'breathe' \| 'colorShift' \| 'flowHorizontal' \| 'static'` | `'rotate'` | Animation style |
| blur | `'softest' … 'strongest' \| 'none' \| number` | `'medium'` | Blur strength |
| duration | `number` | `5` | Seconds per loop |
| scale | `number` | `1` | Glow size relative to the parent |
| transition | `Transition` |  | Override the loop transition |
