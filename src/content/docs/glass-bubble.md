### When to use

- A living glass bubble over an image that magnifies like a lens, trails the mouse and ripples when clicked.

### Usage

```tsx
import GlassBubble from "@/components/ui/glass-bubble";

<GlassBubble src="/garden.jpg" alt="Garden" className="aspect-[4/5] w-96" />
```

Make it bigger and calmer, and pin it in place:

```tsx
<GlassBubble src="/garden.jpg" alt="Garden" size={0.7} wobble={0.3} position={[0.4, 0.6]} pointer={false} />
```

### How it works

The image is uploaded once as a texture and cropped like `object-fit: cover`. The bubble is a dome of glass whose outline ripples with a few slow waves around its edge. The shader measures the dome's slope at every pixel, and light passing through it bends with Snell's law, using an index of refraction of 1.5. Near the middle the bubble magnifies the picture. Toward the rim the glass gets steep enough to flip it, like a thick lens.

Red, green, and blue bend by slightly different amounts, so the rim fringes with color, set by `dispersion`. Its edge reflects more and is ringed by a thin dark line, and a small highlight sits where the surface faces the light. The bent view is clamped to the frame, so the glass never shows anything outside the picture.

With `pointer`, the bubble glides after the mouse and stretches along the way it is moving, then settles back into shape when the mouse stops. A click or tap sends rings of waves out through the glass from that point and makes the outline jiggle for a moment. A tap on a touch screen also moves the bubble there.

The glide and the waves are worked out in the shader from where the bubble started, where it is heading, and when, so the page runs no extra animation code per bubble. Everything moves on the page's shared animation clock.

#### Accessibility and performance

- The original `<img>` stays in the page with its `alt` text and sets the component's size.
- With reduced motion on, the outline holds still, the bubble jumps straight to the pointer without stretching, and clicks do not ripple.
- Following the pointer and rippling are decoration only. The image means the same wherever the bubble is.
- While the image loads, the frame shows a soft pulse in the element's text color, and the effect fades in once its first frame is drawn. The plain image never flashes first.
- Without WebGL2, or when the image fails to load, the original `<img>` shows instead.
- Images from another origin need CORS headers for the effect. Without them, the image loads again without `crossOrigin` and shows unchanged.
- Every instance on the page shares one WebGL2 context and one animation clock, and an instance animates only when it is within 200px of the viewport.
- The `<img>` loads lazily. For an image above the fold, pass `loading="eager"`.

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| src | `string` |  | Image behind the bubble. Same-origin, or served with CORS headers for the effect to apply. |
| alt | `string` |  | Alt text for the image. |
| size | `number` | `0.5` | Bubble width as a fraction of the element's shorter side, from 0.1 to 1. |
| thickness | `number` | `1` | Thickness of the glass. Around 1 the picture flips near the rim. |
| wobble | `number` | `1` | How much the outline ripples, from 0 for a still sphere to 1. |
| dispersion | `number` | `0.35` | How far the glass splits light into colors, from 0 to 1. |
| position | `[x: number, y: number]` | `[0.5, 0.5]` | Where the bubble sits, from 0 to 1 across and down. |
| pointer | `boolean` | `true` | Let the bubble trail the mouse, and send a ripple through it on click or tap. |
| tint | `number` | `0` | How much of the element's text color tints the glass, from 0 to 1. |
| className | `string` |  | Classes on the root. Set size and aspect ratio here, and `text-*` for the tint color. |
