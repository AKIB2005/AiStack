### When to use

- Turns any image into one-bit ordered dithering in your theme's ink and paper colors, live with WebGL2.

### Usage

```tsx
import DitherImage from "@/components/ui/dither-image";

<DitherImage src="/portrait.jpg" alt="Portrait" className="aspect-[4/5] w-96" />
```

Ink is the element's text color and paper is its background color. By default they follow the theme. Set both for a screen look:

```tsx
<DitherImage
  src="/portrait.jpg"
  alt="Portrait"
  matrix={8}
  size={4}
  className="aspect-[4/5] w-96 bg-[#06140c] text-[#7dffb0]"
/>
```

### How it works

The image is uploaded once as a texture and cropped like `object-fit: cover`. The shader splits the surface into square pixels of `size` CSS pixels, rounded to whole device pixels so they stay sharp. It reads the brightness at each pixel's center and compares it with that pixel's threshold in a Bayer matrix. Brighter than the threshold gives paper, darker gives ink.

A 2×2 matrix has 4 grey levels and a bold checker pattern. A 4×4 matrix has 16 levels and an 8×8 matrix has 64, with finer cross-hatched textures. The thresholds are computed in the shader from the pixel's coordinates, so there is no lookup texture.

The shader draws only when a uniform value, the size, or the theme changes. Nothing runs between frames.

#### Accessibility and performance

- The original `<img>` stays in the page with its `alt` text and sets the component's size.
- While the image loads, the frame shows a soft pulse in the element's colors, and the effect fades in once its first frame is drawn. The plain image never flashes first.
- Without WebGL2, or when the image fails to load, the original `<img>` shows instead.
- Images from another origin need CORS headers for the effect. Without them, the image loads again without `crossOrigin` and shows unchanged.
- Every instance on the page shares one WebGL2 context, so a grid of dozens stays within the browser's context limit.
- An instance draws only when it is within 200px of the viewport, after its image has decoded.
- The `<img>` loads lazily. For an image above the fold, pass `loading="eager"`.
- The pixel ratio is capped at 2, and very large elements render at a lower ratio to stay under about 4 megapixels.

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| src | `string` |  | Image to dither. Same-origin, or served with CORS headers for the effect to apply. |
| alt | `string` |  | Alt text for the image. |
| matrix | `2 \| 4 \| 8` | `4` | Bayer matrix size. Larger matrices give more grey levels and a finer pattern. |
| size | `number` | `3` | Dither pixel size in CSS pixels. |
| contrast | `number` | `1` | Tone contrast around mid-grey. Raise it for flat photos. |
| className | `string` |  | Classes on the root. Set size and aspect ratio here, `text-*` for ink, and `bg-*` for paper. |
| intro | `number` | `1.2` | Seconds the picture takes to develop from the top down on first view. `0` skips it. Reduced motion skips it too. |
