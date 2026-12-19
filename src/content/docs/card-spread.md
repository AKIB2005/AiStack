### When to use

- A stacked deck that peeks on hover and fans open into a spread, with CSS only.

### Usage

```tsx
import CardSpread from "@/components/ui/card-spread";

export function Example() {
  return <CardSpread />;
}
```

### How it works

Every card sits at the bottom center of the stage, and only `transform` moves them. Each card's position comes from three custom properties, `--x`, `--y` and `--r`, which the CSS sets per `:nth-child`: a slight tilt for the stacked deck, a stronger one for the hover peek, and a shift plus rotation for the fan. Outer cards travel farthest, so the throw opens from the middle.

Spreading uses a quick throw with a slight overshoot (`--ease-throw`); stacking back up uses a gentler ease-out (`--ease-gather`). The stage never changes size, which keeps the motion smooth.

State is a checkbox behind the toggle label, so there is no React state and no click handler on the cards themselves.

### Customization

Edit the `cards` array to change the content. To change the fan, adjust `--fan-x`, `--fan-y` and `--fan-r` on each `:nth-child` in the component's CSS; `--deck-r` and `--peek-r` set the stacked tilt and the hover peek. Adding or removing cards means adding or removing a matching `:nth-child` block.

To change the throw character, edit `--ease-throw` and `--ease-gather`.
