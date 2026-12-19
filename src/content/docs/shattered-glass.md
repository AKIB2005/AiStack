### When to use

- Shows an image behind broken glass with shards and cracks that spread on view and move on click.

### Usage

```tsx
import ShatteredGlass from "@/components/ui/shattered-glass";

<ShatteredGlass src="/garden.jpg" alt="Garden" className="aspect-[4/5] w-96" />
```

Set where the glass broke, and let a click move it:

```tsx
<ShatteredGlass src="/garden.jpg" alt="Garden" impact={[0.3, 0.6]} pointer />
```

### How it works

The image is uploaded once as a texture and cropped like `object-fit: cover`. Around the impact point the shader splits the glass into cells laid out in rings and spokes, so shards run outward and grow with distance from the impact, like real broken glass. Each shard leans its own way, so light passing through it bends with Snell's law and shows its own slightly shifted, slightly brighter or darker view of the picture. Red, green, and blue bend by slightly different amounts, set by `dispersion`.

Every crack is a white line with a thin dark core, measured in device pixels so it stays crisp at any size. The bent view is clamped to the frame, so the glass never shows anything outside the picture. On a flat grey picture, the average brightness stays within about 3% of the original.

On first view the cracks spread out from the impact over about 600 ms, and then drawing stops. After that the shader draws only when a prop, the size, or the theme changes.

#### Accessibility and performance

- The original `<img>` stays in the page with its `alt` text and sets the component's size.
- The cracks appear at once, without the spreading intro, when reduced motion is on.
- Moving the impact with a click is decoration only. The image means the same wherever the cracks are.
- While the image loads, the frame shows a soft pulse in the element's text color, and the effect fades in once its first frame is drawn. The plain image never flashes first.
- Without WebGL2, or when the image fails to load, the original `<img>` shows instead.
- Images from another origin need CORS headers for the effect. Without them, the image loads again without `crossOrigin` and shows unchanged.
- Every instance on the page shares one WebGL2 context, so a grid of dozens stays within the browser's context limit.
- An instance draws only when it is within 200px of the viewport, after its image has decoded.
- The `<img>` loads lazily. For an image above the fold, pass `loading="eager"`.

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| src | `string` |  | Image behind the glass. Same-origin, or served with CORS headers for the effect to apply. |
| alt | `string` |  | Alt text for the image. |
| impact | `[x: number, y: number]` | `[0.55, 0.4]` | Where the glass broke, from 0 to 1 across and down. |
| pointer | `boolean` | `false` | Let a click move the impact point. |
| size | `number` | `24` | Shard scale in CSS pixels. Smaller gives more, finer shards. |
| strength | `number` | `12` | Thickness of the glass. Higher bends each shard's view further. |
| dispersion | `number` | `0.4` | How far the glass splits light into colors, from 0 to 1. |
| tint | `number` | `0` | How much of the element's text color tints the glass, from 0 to 1. |
| className | `string` |  | Classes on the root. Set size and aspect ratio here, and `text-*` for the tint color. |
