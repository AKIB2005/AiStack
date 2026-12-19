### When to use

- A container with a light that runs around its border, for buttons and cards.

### Usage

```tsx
import AnimatedBorderTrail from "@/components/ui/border-trail";

export function Example() {
  return (
    <AnimatedBorderTrail duration="10s" trailColor="purple" trailSize="sm">
      <div className="max-w-sm text-balance p-4 text-center text-[15px] font-medium text-muted-foreground">
        No longer wasting hours 🕕 looking for the inspiration or trying to
        write everything from scratch 📝.
      </div>
    </AnimatedBorderTrail>
  );
}
```

### How it works

Keyframes and the typed `@property --border-trail-angle` live in the component's CSS — Tailwind utilities cannot register typed custom properties or animate them.

The trail layer is an absolutely positioned `conic-gradient` whose start angle reads `--border-trail-angle`. Keyframes sweep that property from `0deg` to `360deg`; duration comes from the `duration` prop via an inline `animation` style so each instance can run at its own speed without a separate `@theme` token.

The inner panel sits above the gradient (`relative` + inset rounding) so only a 1px ring of the spinning conic shows through as the border trail. Adjust `trailColor` and `trailSize` to change the highlight colour and arc length.

`prefers-reduced-motion`: consider wrapping with a static border variant in your app — the component does not pause the loop automatically.
