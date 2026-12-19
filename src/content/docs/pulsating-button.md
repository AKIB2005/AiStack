A button with a soft pulsing ring that draws attention.

### When to use

- A single primary action that must not be missed
- Live or recording states

### Usage

```tsx
import { PulsatingButton } from "@/components/ui/pulsating-button"
```

```tsx
<PulsatingButton>Pulsating Button</PulsatingButton>
```

### Examples

#### Ripple Variant

### Props

| Prop         | Type                  | Default                          | Description                                |
| ------------ | --------------------- | -------------------------------- | ------------------------------------------ |
| `children`   | `React.ReactNode`     | `-`                              | The content of the button.                 |
| `className`  | `string`              | `-`                              | Additional class names for the button.     |
| `pulseColor` | `string`              | `Derived from button background` | Any valid CSS color for the pulsing waves. |
| `duration`   | `string`              | `1.5s`                           | The duration of one pulse.                 |
| `distance`   | `string`              | `8px`                            | How far the pulse expands from the button. |
| `variant`    | `"pulse" \| "ripple"` | `pulse`                          | The pulse animation style.                 |
