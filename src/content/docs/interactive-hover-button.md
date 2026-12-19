A pill button whose dot expands on hover to reveal the label again with an arrow.

### When to use

- Calls to action that invite a click
- Minimal landing pages

### Usage

```tsx
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button"
```

```tsx
<InteractiveHoverButton>Interactive Hover Button</InteractiveHoverButton>
```

### Props

| Prop        | Type     | Default  | Description                                   |
| ----------- | -------- | -------- | --------------------------------------------- |
| `text`      | `string` | `Button` | The text to be displayed inside the button    |
| `className` | `string` | `-`      | Additional class names to style the component |
