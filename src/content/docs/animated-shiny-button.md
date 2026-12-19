A dark button with a rotating light sweep around its border.

### Usage

```tsx showLineNumbers
import { AnimatedShinyButton } from "@/components/ui/animated-shiny-button"
```

```tsx showLineNumbers
<AnimatedShinyButton>Get Started</AnimatedShinyButton>
```

### Props

| Prop        | Type              | Default | Description                                        |
| ----------- | ----------------- | ------- | -------------------------------------------------- |
| `children`  | `React.ReactNode` | `-`     | The content to display inside the button           |
| `className` | `string`          | `""`    | Additional CSS classes to apply to the button      |
| `url`       | `string`          | `-`     | Optional URL to make the button function as a link |

### Features

- **Cyan Shimmer Effect**: Beautiful animated cyan gradient that rotates around the button
- **Automatic Theme Support**: Automatically adapts to light and dark themes
- **Interactive Animations**: Hover effects with enhanced shimmer and breathing animations
- **Dot Pattern**: Subtle animated dot pattern overlay for added visual interest
- **Smooth Transitions**: Fluid animations with custom easing curves
- **Accessible**: Proper focus states and keyboard navigation support
- **Flexible Usage**: Can function as either a button or a link depending on the `url` prop
