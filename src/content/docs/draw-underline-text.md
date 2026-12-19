### When to use

- On hover an underline draws in from the left; on exit it retracts out to the right.

### Usage

```tsx
import DrawUnderlineText from "@/components/ui/draw-underline-text";

<DrawUnderlineText className="text-sm text-foreground">About us</DrawUnderlineText>
```

Inside a card or list row, pass `groupHover` so the line follows the whole link, not just the label. Put `truncate` or `line-clamp-*` on `labelClassName` — if you clip the root, the underline gets clipped too.

```tsx
<a href="..." className="group block">
  <DrawUnderlineText groupHover labelClassName="truncate text-sm" className="text-foreground">
    Site title
  </DrawUnderlineText>
</a>
```

### How it works

Layout classes (`relative`, `inline-block`, `max-w-full`, `block` on the label) live on the TSX via Tailwind. The scaleX underline — `::after`, transform-origin flip on enter/exit, and `.group` hover — lives in the component's CSS because pseudo-elements and origin swaps are awkward in utility classes alone.
