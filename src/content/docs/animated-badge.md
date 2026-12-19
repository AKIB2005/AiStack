A pill badge with a moving gradient border, for announcing what's new.

### Usage

```tsx showLineNumbers
import AnimatedBadge from "@/components/ui/animated-badge"
```

```tsx showLineNumbers
<AnimatedBadge
  text="Introducing AiStack ui"
  color="#22d3ee"
  href="/docs/components/animated-badge"
/>
```

### Props

| Prop    | Type     | Default                  | Description                                      |
| ------- | -------- | ------------------------ | ------------------------------------------------ |
| `text`  | `string` | `"Introducing AiStackui"` | The text content to display in the badge         |
| `color` | `string` | `"#22d3ee"`              | Hex color or CSS color value for the badge theme |
| `href`  | `string` | `-`                      | Optional link URL to make the badge clickable    |
