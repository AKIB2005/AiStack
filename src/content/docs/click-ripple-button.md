A button that sends a ripple out from the exact point you click.

### When to use

- Tactile feedback on primary actions
- Material-style interfaces

### Usage

```tsx
import { RippleButton } from "@/components/ui/click-ripple-button"
```

```tsx
<RippleButton>Ripple Button</RippleButton>
```

### Props

| Prop          | Type              | Default     | Description                            |
| ------------- | ----------------- | ----------- | -------------------------------------- |
| `children`    | `React.ReactNode` | `-`         | The content of the button.             |
| `className`   | `string`          | `-`         | Additional class names for the button. |
| `rippleColor` | `string`          | `"#ffffff"` | The color of the rippling waves.       |
| `duration`    | `string`          | `"600ms"`   | The time span of one ripple.           |
