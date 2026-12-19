An Android phone frame drawn in SVG that wraps a screenshot, video or any content.

### When to use

- Showing a mobile app screen on a landing page
- Product tours that need a device frame without image assets

### Usage

```tsx
import { Android } from "@/components/ui/android"
```

```tsx
<Android />
```

### Props

| Prop       | Type     | Default | Description                        |
| ---------- | -------- | ------- | ---------------------------------- |
| `width`    | `number` | `433`   | The width of the Android window    |
| `height`   | `number` | `882`   | The height of the Android window   |
| `src`      | `string` | `-`     | The source of the image to display |
| `videoSrc` | `string` | `-`     | The source of the video to display |

The `Android` component also accepts all properties of the `SVGElement` type.
