### When to use

A 3x3 grid-based loading animation with preset patterns, customizable colors, and multiple animation modes.

### Features

- 60+ preset patterns: solo, lines, waves, corners, shapes, stripes, spirals, and more
- Three animation modes: pulse, sequence, stagger
- Five color presets plus custom CSS color support
- Four size presets plus custom pixel values
- Glow effect that scales with size
- Respects reduced motion preferences
- Accessible with proper ARIA attributes

### Accessibility

#### ARIA Attributes

| Attribute | Element | Purpose |
|-----------|---------|---------|
| `aria-label="Loading"` | `output` element | Communicates the loading status to screen readers |

#### Screen Reader

- The component uses the semantic `output` HTML element, which has an implicit `role="status"` with `aria-live="polite"`, making it announce loading status to assistive technologies.

#### Reduced Motion

This component respects the `prefers-reduced-motion` media query via `useReducedMotion` from Motion. When reduced motion is preferred (or when the `static` prop is set), all pulse, stagger, and sequence animations are disabled and cells are displayed statically with their glow effect.

### Sizes

Four preset sizes: `sm` (24px), `md` (32px), `lg` (48px), `xl` (64px)

Or pass a number for exact pixel value:

```tsx
<GridLoader size={40} />
```

### Props

| Name | Type | Description |
| --- | --- | --- |
| blur | `number` | Blur amount in pixels — creates a soft glow effect |
| className | `string` | Additional CSS classes |
| color | `"white" \| "red" \| "blue" \| "green" \| "amber" \| string` | Color preset or custom CSS color |
| gap | `number` | Gap between cells in pixels |
| mode | `"pulse" \| "sequence" \| "stagger"` | Animation mode |
| pattern | `PresetPattern \| GridMatrix` | Pattern to display - preset name or custom 3x3 matrix |
| rounded | `boolean` | Use rounded (circular) cells instead of square |
| sequence | `Array<PresetPattern \| GridMatrix>` | Array of patterns for sequence mode |
| size | `"sm" \| "md" \| "lg" \| "xl" \| number` | Size preset or pixel value |
| speed | `"slow" \| "normal" \| "fast"` | Animation speed |
| static | `boolean` | Disable animation and show static pattern |
