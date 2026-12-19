A dark button with a flowing rainbow glow under its edge.

### When to use

- Launch and download calls to action
- Playful brand moments

### Usage

```tsx
import { RainbowButton } from "@/components/ui/rainbow-button"
```

```tsx
<RainbowButton>Rainbow Button</RainbowButton>
```

### Props

| Prop        | Type                                  | Default     | Description                                         |
| ----------- | ------------------------------------- | ----------- | --------------------------------------------------- |
| `children`  | `React.ReactNode`                     | `-`         | The content to be displayed inside the button.      |
| `className` | `string`                              | `-`         | Additional CSS classes to be applied to the button. |
| `variant`   | `"default" \| "outline"`              | `"default"` | The variant of the button.                          |
| `size`      | `"default" \| "sm" \| "lg" \| "icon"` | `"default"` | The size of the button.                             |
