### When to use

- Captions over photos, blurred list edges, frosted footers

### Usage

```tsx
import { ProgressiveBlur } from "@/components/ui/progressive-blur-edge";

<div className="relative">
  <img src="/photo.jpg" alt="" />
  <ProgressiveBlur className="absolute bottom-0 h-1/2 w-full" blurIntensity={0.5} />
</div>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| direction | `'top' \| 'right' \| 'bottom' \| 'left'` | `'bottom'` | Edge that is most blurred |
| blurLayers | `number` | `8` | Number of blur steps |
| blurIntensity | `number` | `0.25` | Blur per layer |
| ...motion div props | `HTMLMotionProps<'div'>` |  | animate, variants and more |
