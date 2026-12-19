Text that fades in from above, below or in place.

### Usage

```tsx showLineNumbers
import { FadeText } from "@/components/ui/fade-text"
```

#### Basic Usage

```tsx showLineNumbers
<FadeText text="Welcome to the future" direction="in" />
```

### Props

| Prop           | Type                     | Default | Description                                  |
| -------------- | ------------------------ | ------- | -------------------------------------------- |
| `text`         | `string`                 | `""`    | The text content to animate                  |
| `className`    | `string`                 | `""`    | Additional CSS classes                       |
| `direction`    | `"in" \| "up" \| "down"` | `"in"`  | Animation direction                          |
| `staggerDelay` | `number`                 | `0.15`  | Delay between staggered animations (up/down) |
| `wordDelay`    | `number`                 | `0.1`   | Delay between word animations (in direction) |
