Stacked backdrop-blur layers with a gradient mask that soften the top or bottom of a scroll area.

### When to use

- Edge Blur is a React component for shadcn/ui built on CSS backdrop-filter and mask-image
- Use it under fixed headers, above bottom navigation, or at the edges of long scrolling pages

### Usage

```tsx
import { BottomBlur, EdgeBlur, TopBlur } from "@/components/ui/edge-blur";
```

```tsx
export function PageChrome() {
  return (
    <>
      <main>{/* … */}</main>
      <BottomBlur height={80} />
    </>
  );
}
```

### Notes

- Uses repeated `backdrop-filter` layers with increasing blur radius and a CSS mask for a smooth falloff.
- Does not block pointer events (`pointer-events-none`).
