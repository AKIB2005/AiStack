### When to use

Animated React per-character text reveal where characters start from both edges and converge toward the center. Built with Motion for modern product hero typography.

### Features

- Per-character edges-in reveal with subtle blur and upward drift
- Delay computed by distance from the nearest edge — characters converge to center
- Directional emphasis for modern product hero systems
- Configurable delay and per-step stagger
- Optional scroll-trigger via `triggerOnView`
- Accessible: respects `prefers-reduced-motion`

### Accessibility

#### Reduced Motion

Respects the `prefers-reduced-motion` media query via `useReducedMotion` from Motion. When reduced motion is preferred, the text renders immediately at full opacity with no blur or movement. The full string is exposed to screen readers via `aria-label`, with the per-character spans `aria-hidden`.

### Props

| Name | Type | Description |
| --- | --- | --- |
| children (required) | `string` |  |
| className | `string` |  |
| delay | `number` | Delay before the animation starts, in milliseconds. |
| stagger | `number` | Per-step stagger between characters, in milliseconds. |
| triggerOnView | `boolean` | Animate only once the text scrolls into view. |
