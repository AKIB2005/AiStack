Characters that grow bolder as the pointer passes over them, using variable font weight.

### When to use

- Interactive display headings
- Portfolio names and titles

### Usage

```tsx
import { KineticText } from "@/components/ui/kinetic-text"
```

```tsx
<KineticText text="some text" />
```

### Props

| Prop        | Type                                                            | Default | Description                                         |
| ----------- | --------------------------------------------------------------- | ------- | --------------------------------------------------- |
| `text`      | `string`                                                        | `-`     | The text content to render with the kinetic effect. |
| `as`        | `"h1" \| "h2" \| "h3" \| "h4" \| "h5" \| "h6" \| "p" \| "span"` | `"h1"`  | The HTML element to render as.                      |
| `className` | `string`                                                        | `-`     | Additional class names for the wrapper element.     |
