A shower of meteors streaking diagonally across a container.

### When to use

- Hero sections and dark cards
- Space or launch themed pages

### Usage

```tsx
import { Meteors } from "@/components/ui/meteors"
```

```tsx
<div className="relative h-[500px] w-full overflow-hidden">
  <Meteors />
</div>
```

### Props

#### Meteors

| Prop          | Type     | Default | Description                                             |
| ------------- | -------- | ------- | ------------------------------------------------------- |
| `number`      | `number` | `20`    | Number of meteors                                       |
| `minDelay`    | `number` | `0.2`   | Minimum delay in seconds before meteor animation starts |
| `maxDelay`    | `number` | `1.2`   | Maximum delay in seconds before meteor animation starts |
| `minDuration` | `number` | `2`     | Minimum duration in seconds for meteor animation        |
| `maxDuration` | `number` | `10`    | Maximum duration in seconds for meteor animation        |
| `angle`       | `number` | `215`   | Angle in degrees for meteor trajectory                  |
| `className`   | `string` | -       | Optional additional CSS classes                         |
