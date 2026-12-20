### When to use

An iOS Camera-style exposure slider with a draggable ticker, animated notch marks, and a circular progress indicator.

### Features

- Draggable ticker with spring-physics snap behavior
- Animated notch marks with proximity-based height and opacity
- Circular SVG progress ring showing positive/negative values
- Edge fade gradient for depth effect
- Configurable min/max range and step size
- onChange callback for value tracking
- Respects reduced motion preferences

### Accessibility

#### Reduced Motion

This component respects the `prefers-reduced-motion` media query via `useReducedMotion` from Motion. When reduced motion is preferred, the spring smoothing on the drag offset is bypassed and the raw motion value is used directly for instant visual feedback.

### Props

| Name | Type | Description |
| --- | --- | --- |
| accentColor | `string` | Accent color for the active notch and progress ring (CSS color value) |
| className | `string` | Additional CSS classes |
| defaultValue | `number` | Initial value |
| max | `number` | Maximum value |
| min | `number` | Minimum value |
| onChange | `(value: number) => void; /** Show the circular progress indicator w...` | Callback fired when the value changes |
