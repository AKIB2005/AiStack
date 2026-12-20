### When to use

React transition wrapper that swaps content under a custom faceted WebGL prism field — frame-level, persistent, and reduced-motion friendly.

### Features

- Route/state transition wrapper triggered by a `transitionKey`
- Custom faceted prism field rendered over the whole component frame with a persistent WebGL shader controller
- Swaps the new content at the shader midpoint so the reveal lands under the crest
- Direction controls for product-specific motion language
- Accessible: honors `prefers-reduced-motion` and keeps semantic content in the DOM

### Accessibility

#### Reduced Motion

The component uses `useReducedMotion` from Motion. When reduced motion is preferred, content swaps immediately, the sweep is skipped, and `onRest` still fires so application logic stays consistent.

### Props

| Name | Type | Description |
| --- | --- | --- |
| children (required) | `ReactNode` | Content rendered underneath the sweep. |
| className | `string` | Optional wrapper className. |
| direction | `PrismSweepDirection` | Direction the prism field travels from. |
| duration | `number` | Total sweep duration, in milliseconds. |
| onRest | `() => void; /** Optional tone preset for the shader palette and fie...` | Called after the sweep finishes. |
