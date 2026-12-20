### When to use

Reveal any children through a custom SVG shape mask that can morph continuously, on scroll, or on hover.

### Features

- Four presets — blob, arch, diamond and wave — plus a fully custom path
- Uses `clipPathUnits="objectBoundingBox"` so the shape always scales with its box
- Three animated modes — a continuous ambient morph loop, a scroll-stepped morph, and a hover morph — plus a static "none"
- Only animates the mask's `d` attribute, which is the mask itself — no layout-affecting properties change
- Full `prefers-reduced-motion` support

### Accessibility

#### ARIA Attributes

| Attribute | Element | Purpose |
|-----------|---------|---------|
| `aria-hidden="true"` | Hidden `<svg>`/`<clipPath>` definition | Hides the invisible mask-definition markup from assistive technology |

#### Screen Reader

- The mask machinery lives in a zero-size, `aria-hidden` `<svg>` — it is never announced.
- `children` render in a normal, visible `<div>` and remain fully readable and reachable regardless of the current mask shape or animation state.

#### Reduced Motion

This component respects `prefers-reduced-motion` via `useReducedMotion` from Motion. When reduced motion is preferred, the mask renders as the first path with no morphing and no scroll coupling — content is always visible through a static shape.

### Props

| Name | Type | Description |
| --- | --- | --- |
| animate | `SvgClipMaskAnimate` | "morph" cycles through morphPaths forever, "scroll" steps through them as the container scrolls, "hover" swaps to morphPaths[0] on hover. |
| children (required) | `ReactNode` |  |
| className | `string` |  |
| container | `RefObject<HTMLElement \| null>` | Ref to a scrollable ancestor that drives "scroll" mode instead of the window. |
| duration | `number` | Seconds for one full "morph" loop. |
| morphPaths | `string[]` | Paths to cycle between for "morph"/"scroll"/"hover". They must all share the same command structure (same sequence of M/L/C/Z and point counts) — browsers interpolate matching parameters positionally, so mismatched structures snap instead of morphing smoothly. |
| path | `string` | Custom path data, in objectBoundingBox (0..1) coordinates. Required when shape is "custom". |
| shape | `SvgClipMaskShape` |  |
