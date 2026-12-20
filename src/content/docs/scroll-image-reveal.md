### When to use

An image revealed by an animated mask as it scrolls into view, with a counter-parallax on the image itself.

### Features

- Five mask styles — wipe, curtain, circle, blinds and scale
- Independent counter-parallax travel on the image itself
- The mask is applied to the frame, never the image, so a clip always lines up with the frame's edges
- The image is overscanned by the parallax distance on both edges, so the travel can never drag a strip of background into view
- The `scale` mask settles *down* from a slight overscan instead of growing from smaller than the frame, so no gap ever opens at the sides
- Driven by `motion/react`'s `useScroll` with a spring for organic easing
- Works against the window or any scrollable ancestor via the `container` prop
- Optional `once` mode that never re-hides the image after it has revealed
- Only animates `clip-path`, `mask-image`, `opacity`, `scale` and `transform` — all compositor-friendly
- Full `prefers-reduced-motion` support

### Accessibility

#### ARIA Attributes

| Attribute | Element | Purpose |
|-----------|---------|---------|
| `alt` | `img` | Required accessible description, always rendered regardless of animation state |

#### Screen Reader

- The image is a standard `<img>` with the required `alt` text — screen readers announce it immediately, independent of scroll position or mask progress.
- No content is hidden from assistive technology; only the visual reveal is animated.

#### Reduced Motion

This component respects `prefers-reduced-motion` via `useReducedMotion` from Motion. When reduced motion is preferred, the image renders fully visible immediately — no clip-path mask, no mask-image, no scale-in and no parallax travel are applied, and the parallax overscan collapses to zero so the image sits flush in its frame.

### Props

| Name | Type | Description |
| --- | --- | --- |
| alt (required) | `string` | Accessible description of the image. Required. |
| className | `string` |  |
| container | `RefObject<HTMLElement \| null>` | Ref to a scrollable ancestor that drives progress instead of the window. |
| direction | `ScrollImageRevealDirection` | Reveal direction. Only left/right apply to "wipe" and "blinds"; only up/down apply to "curtain". |
| mask | `ScrollImageRevealMask` |  |
| offset | `ScrollOffset` | Motion `useScroll` offset tuple, e.g. ["start end", "end start"]. |
| once | `boolean` | Freeze the reveal once fully open instead of re-hiding on scroll-up. |
| parallax | `number` | Counter-parallax travel of the image, in pixels. |
| rounded | `string` | Tailwind rounded-* class applied to the frame. |
| src (required) | `string` |  |
