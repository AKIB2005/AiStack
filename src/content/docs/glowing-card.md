### When to use

- A card that glows with a soft multi-color gradient when hovered.

### Usage

```tsx
import GlowingCard from "@/components/ui/glowing-card";

export function Example() {
  return (
    <GlowingCard fromColor="#4158D0" viaColor="#C850C0" toColor="#FFCC70" />
  );
}
```

### How it works

The outer wrapper paints a gradient and uses `p-0.5` so the gradient reads as a border around the inner panel. On hover, a multi-stop glow shadow and `brightness-150` ramp up over 500ms.

Inside, a second copy of the same gradient sits `absolute inset-0` with `blur-20` — that layer was stacking as a normal block sibling before, which broke the layout. Pinning it behind the content (`relative` + `overflow-hidden` on the inner shell) restores the soft bloom under the card face. Pass `fromColor`, `viaColor`, and `toColor` to retint both the border and the blur wash.

`prefers-reduced-motion`: no special branch — hover still changes shadow and brightness; only the 500ms transitions are decorative.
