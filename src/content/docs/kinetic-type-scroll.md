### When to use

Editorial kinetic typography driven by scroll — words scale, track and shift weight as the section scrolls, so the phrase breathes.

### Features

- Each word maps its own slice of scroll progress to a scale, lift, opacity, tracking (letter-spacing) and weight curve
- Windows overlap and the wave is centred in the range with head- and tail-room, so the crest travels through the phrase while it is parked in view rather than as it leaves
- Curves are smoothed with `useSpring` so the phrase reads as a continuous wave rather than a snap
- Configurable `scaleRange`, `liftRange`, `dimRange`, `trackingRange`, `weightRange`, `stagger`, and Motion `offset` (defaults to `["start 0.9", "end 0.45"]`)
- Must be driven by a scrollable container, passed via the `container` ref — give that container `position: relative` so Motion can resolve the target's offsets against it
- Respects `prefers-reduced-motion` by rendering the phrase statically at its peak weight

### Accessibility

#### ARIA Attributes

| Attribute | Element | Purpose |
|-----------|---------|---------|
| `aria-label` | Wrapper element | Exposes the full phrase once to assistive technology |
| `aria-hidden="true"` | Per-word spans | Hides the animated words from screen readers |

#### Screen Reader

- The wrapper carries `aria-label={words.join(" ")}`, announcing the full phrase as one string.
- Each word span underneath is `aria-hidden`, so the scroll-driven fragments are never read individually.
- The text remains selectable in the DOM at all times.

#### Reduced Motion

Respects the `prefers-reduced-motion` media query via `useReducedMotion` from Motion. When reduced motion is preferred, every word renders statically at the top of `weightRange` with no scale, no lift and no dimming — the phrase simply reads at full strength, with no scroll listeners and no springs.

### Props

| Name | Type | Description |
| --- | --- | --- |
| align | `KineticTypeScrollAlign` |  |
| className | `string` |  |
| container | `RefObject<HTMLElement \| null>` | Scrollable ancestor whose progress drives the effect. |
| dimRange | `[number, number]` | Opacity at rest vs. at each word's peak. |
| liftRange | `[number, number]` | Vertical offset in px at rest vs. at each word's peak. |
| offset | `ScrollOffsetTuple` | Motion scroll offset tuple, forwarded to `useScroll`. |
| scaleRange | `[number, number]` | Scale applied at rest vs. at each word's peak. |
| stagger | `number` | Fractional offset between each word's active scroll window (0-1). |
| trackingRange | `[number, number]` | Letter-spacing in px at rest vs. at each word's peak. |
| weightRange | `[number, number]` | `font-variation-settings` "wght" at rest vs. at each word's peak. Only visible when the active font is a variable font. |
| words (required) | `string[]` |  |
