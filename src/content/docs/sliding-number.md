### When to use

- Clocks, timers, prices and live counts

### Usage

```tsx
import { SlidingNumber } from "@/components/ui/sliding-number";

<SlidingNumber value={minutes} padStart />
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| value | `number` |  | Required. Number to show |
| padStart | `boolean` | `false` | Pad single digits with a zero |
| decimalSeparator | `string` | `'.'` | Separator shown for decimals |
