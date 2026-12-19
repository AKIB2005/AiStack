### When to use

- Counters, prices, totals and dashboard stats that change while you watch

### Usage

```tsx
import { AnimatedNumber } from "@/components/ui/animated-number";

<AnimatedNumber value={value} springOptions={{ bounce: 0, duration: 1000 }} />
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| value | `number` |  | Required. Target value |
| springOptions | `SpringOptions` |  | Spring used to reach the value |
| as | `ElementType` | `'span'` | Rendered element |
| className | `string` |  | Classes on the element |
