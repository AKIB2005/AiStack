Counts up or down to a value with spring physics when it scrolls into view.

### When to use

- Stats and KPIs on landing pages
- Animated counters in dashboards

### Usage

```tsx
import { NumberTicker } from "@/components/ui/number-ticker-spring"
```

```tsx
<NumberTicker value={100} />
```

### Props

| Prop            | Type         | Default | Description                          |
| --------------- | ------------ | ------- | ------------------------------------ |
| `value`         | `int`        | `0`     | The value to count to                |
| `direction`     | `up \| down` | `"up"`  | The direction to count in            |
| `delay`         | `number`     | `0`     | The delay before counting            |
| `decimalPlaces` | `number`     | `0`     | The number of decimal places to show |
| `startValue`    | `number`     | `0`     | The value to start counting from     |
