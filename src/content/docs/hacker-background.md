Falling characters on a canvas, matrix style, in any color.

### Customization Example

### Usage

```tsx showLineNumbers
import { HackerBackground } from "@/components/ui/hacker-background"
```

```tsx showLineNumbers
<HackerBackground color="#0F0" fontSize={14} speed={1} />
```

### Props

| Prop        | Type     | Default  | Description                                      |
| ----------- | -------- | -------- | ------------------------------------------------ |
| `color`     | `string` | `"#0F0"` | Color of the falling characters (hex color)      |
| `fontSize`  | `number` | `14`     | Size of the characters in pixels                 |
| `speed`     | `number` | `1`      | Speed multiplier for character falling animation |
| `className` | `string` | `""`     | Additional CSS classes to apply to the canvas    |
