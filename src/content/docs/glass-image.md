### When to use

- Shows an image through patterned glass: pyramids, reeds or slats that refract the picture.

### Usage

```tsx
import GlassImage from "@/components/ui/glass-image";

<GlassImage src="/garden.jpg" alt="Garden" pattern="reeds" className="aspect-[4/5] w-96" />
```

Shape the glass with `size` and `strength`:

```tsx
<GlassImage src="/garden.jpg" alt="Garden" pattern="tiles" size={36} strength={16} />
```

For colored glass, set a text color and a `tint`:

```tsx
<GlassImage src="/garden.jpg" alt="Garden" pattern="reeds" tint={0.45} className="text-sky-500" />
```

Patterned glass shows best over a detailed picture. Over large flat areas there is little for it to bend.

### How it works

The image is uploaded once as a texture and cropped like `object-fit: cover`. Each pattern describes the shape of the glass surface, and the shader works out the surface's tilt at every pixel. Light coming straight through is bent by that tilt with Snell's law, using an index of refraction of 1.5, and the picture is read from where the bent ray lands. `strength` sets how thick the glass is. The landing spot is clamped to the frame, so the glass never shows anything outside the picture.

Red, green, and blue use slightly different indices, so steep edges split into thin color fringes, and `dispersion` sets how far apart they spread. Patterned glass also softens what is behind it a little, read from the image's mipmaps. Edges that turn away from the viewer reflect more, and a small highlight sits where the surface faces the light.

- **Tiles** are square pyramids on a grid turned by `angle`, 45 degrees by default. Each face bends the picture its own way and catches the light a little differently.
- **Reeds** are vertical rounded flutes `size` pixels wide. Each one acts as a small cylindrical lens and magnifies a slice of the picture, with a thin seam between them.
- **Slices** are horizontal slats on a slight tilt. Each slat leans by its own amount, so it shifts the picture sideways with a strong color split, and catches a bright line along its edge.

Creases, seams, and slat borders ease over about one device pixel, so the edges stay clean and do not shimmer as the element resizes. On a flat grey picture, the average brightness stays within about 3.5% of the original for every pattern.

The shader draws only when a prop, the size, or the theme changes. Nothing runs between frames.

#### Accessibility and performance

- The original `<img>` stays in the page with its `alt` text and sets the component's size.
- While the image loads, the frame shows a soft pulse in the element's text color, and the effect fades in once its first frame is drawn. The plain image never flashes first.
- Without WebGL2, or when the image fails to load, the original `<img>` shows instead.
- Images from another origin need CORS headers for the effect. Without them, the image loads again without `crossOrigin` and shows unchanged.
- Every instance on the page shares one WebGL2 context, so a grid of dozens stays within the browser's context limit.
- An instance draws only when it is within 200px of the viewport, after its image has decoded.
- The `<img>` loads lazily. For an image above the fold, pass `loading="eager"`.
- The pixel ratio is capped at 2, and very large elements render at a lower ratio to stay under about 4 megapixels.

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| src | `string` |  | Image behind the glass. Same-origin, or served with CORS headers for the effect to apply. |
| alt | `string` |  | Alt text for the image. |
| pattern | `"tiles" \| "reeds" \| "slices"` | `"tiles"` | Texture of the glass. |
| size | `number` | `24` | Cell size in CSS pixels: tile width, reed width, or slat height. |
| strength | `number` | `12` | Thickness of the glass. Higher bends the picture further. |
| dispersion | `number` | `0.4 tiles, 0.6 reeds, 1 slices` | How far the glass splits light into colors at steep edges, from 0 to 1. |
| angle | `number` | `45 tiles, -4 slices` | Rotation in degrees for tiles and slices. |
| tint | `number` | `0` | How much of the element's text color tints the glass, from 0 to 1. |
| className | `string` |  | Classes on the root. Set size and aspect ratio here, and `text-*` for the tint color. |
