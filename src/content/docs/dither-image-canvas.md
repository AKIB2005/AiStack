An image figure with an ordered dither effect and adjustable partial-reveal overlays.

### When to use

- Dither Image is a React image component for shadcn/ui built on next/image and the dither-plugin Tailwind utility
- Use it for editorial photos, portfolio grids, or landing page heroes, including partial reveals that dither only part of an image

### Usage

```tsx
import {
  DitherImage,
  DitherImageCaption,
  DitherImageContent,
  DitherImageFrame,
} from "@/components/ui/dither-image-canvas";
```

```tsx
<DitherImage>
  <DitherImageFrame aspectRatio="square" size="md">
    <DitherImageContent
      src="/images/photo.jpg"
      alt="Example"
      fill
      sizes="(min-width: 768px) 33vw, 100vw"
    />
  </DitherImageFrame>
  <DitherImageCaption>
    Caption stays crisp outside the filtered surface.
  </DitherImageCaption>
</DitherImage>
```

### Props

| Export | Role |
| --- | --- |
| `DitherImage` | `<figure>` wrapper; groups frame + caption without applying dither filters. |
| `DitherImageFrame` | Dither surface: `size`, `aspectRatio`, `grayscale`, `contrast`, `brightness`, `blur`, `opacity`, `rounded`, `invertOnDark`, and CSS variables via `style`. |
| `DitherImageContent` | `next/image` child; use `fill` + `object-cover` sizing inside the frame. |
| `DitherImageReveal` | Relative, overflow-hidden stage for partial dither layouts. |
| `DitherImageOverlay` | Absolutely positioned duplicate image with a gradient **`maskImage`**; props `direction`, `from`, `to`, `maskClassName`. |
| `DitherImageCaption` | `<figcaption>` with muted typography defaults. |

**Types:** `DitherSize`, `DitherAspectRatio`, `DitherRevealDirection` are exported for props and demos.

### Notes

- The dither class must sit on a **wrapper** around the media: the plugin paints with `::after`, which does not apply to raw `<img>` / `<video>` nodes.
- The frame applies `filter: grayscale() brightness() blur() contrast()` to **all** descendants—keep captions and UI chrome outside **`DitherImageFrame`**.
- Effect is CSS-only and Safari-friendly (no SVG filters). Runtime cost is negligible once styles are loaded.
