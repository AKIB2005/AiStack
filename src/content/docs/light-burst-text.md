### When to use

- Bright text with light streaking out from a center point, split into colored fringes and rays.

### Usage

```tsx
import LightBurst from "@/components/ui/light-burst-text";

<LightBurst text="AiStack" className="h-96 w-full bg-zinc-950 text-8xl font-bold text-white" />
```

Longer streaks, fewer and broader rays, and a center that stays put:

```tsx
<LightBurst text="Launch" spread={0.85} rays={16} pointer={false} className="h-96 w-full bg-black text-7xl text-amber-100" />
```

The text takes its font, size, weight, and color from the element or from `textClassName`, and the element's background sets the look. Light text on a dark background glows. Dark text on a light background casts colored shade instead, so it stays legible in either theme.

### How it works

The text stays in the page as real text. The component also paints it into an offscreen canvas at the same spot, in the same font and color, and the shader samples that canvas.

For every pixel, the shader walks 16 steps from the pixel toward the burst center and samples the text at each step, a radial zoom blur. Red, green, and blue sample at slightly different scales, so each streak splits into colored fringes toward its tip. Each sample passes through a bright-pass, so only the bright parts of the text throw light, and steps further along count for less. A small per-pixel offset keeps the steps from banding.

An angular noise mask then breaks the glow into separate rays, and the noise changes slowly over time, so the rays shimmer. The real text sits on top, crisp and selectable.

On first view the streaks grow from the text over about 900 ms, easing out. With `pointer`, the burst center glides after the mouse and drifts back to the middle when it leaves.

#### Accessibility and performance

- The text is real text in the page. It sets the layout, reads normally with a screen reader, and can be selected and copied.
- With reduced motion on, the streaks appear at full length at once and the rays hold still.
- The light is decoration only. The text means the same with or without it.
- Changing `text` repaints only the offscreen canvas. Fonts that finish loading, a theme change on any parent, and a change in the text's size repaint it too, so the streaks always match the text.
- Without WebGL2, the plain text shows.
- Every instance on the page shares one WebGL2 context and one animation clock, and an instance animates only when it is within 200px of the viewport.
- The glow is drawn at half the screen's pixel density and scaled up, because the text on top stays sharp. Each pixel takes 48 texture samples. For a full-screen hero on a slow device, keep the element no larger than it needs to be.

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| text | `string` |  | The words that burst with light. Keep it short, like a logo or one line. |
| spread | `number` | `0.6` | How far the light streaks out from the text, from 0 to 1. |
| rays | `number` | `40` | How many rays the light breaks into around the circle. |
| aberration | `number` | `0.5` | How far red, green, and blue split apart along each streak, from 0 to 1. |
| pointer | `boolean` | `true` | Let the burst center follow the pointer, and drift back to the middle when it leaves. |
| textClassName | `string` |  | Classes on the text itself. |
| className | `string` |  | Classes on the root. Set its size, background, and text styles here. |
