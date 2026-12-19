### When to use

- Playful loading labels with more depth than a flat shimmer

### Usage

```tsx
import { TextShimmerWave } from "@/components/ui/text-shimmer-wave";

<TextShimmerWave duration={1}>Generating code…</TextShimmerWave>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | `string` |  | Required. Text |
| duration | `number` | `1` | Seconds per wave |
| zDistance / xDistance / yDistance | `number` | `10 / 2 / -2` | Letter movement |
| scaleDistance | `number` | `1.1` | Peak scale |
| rotateYDistance | `number` | `10` | Peak rotation |
| spread | `number` | `1` | Wave width |
