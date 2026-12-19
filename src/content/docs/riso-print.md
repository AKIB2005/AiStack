### When to use

- Prints a photo in one to three bright spot inks with misregistered, grainy layers, live with WebGL2.

### Usage

```tsx
import RisoPrint from "@/components/ui/riso-print";

<RisoPrint src="/portrait.jpg" alt="Portrait" className="aspect-[4/5] w-96 bg-[#f7f3ea]" />
```

The paper is the element's background color. A transparent background prints on white paper whatever sits behind it, so set an opaque `bg-*` when the paper color matters. Pass one to three inks, in printing order, and pick specks or a dot screen:

```tsx
<RisoPrint
  src="/portrait.jpg"
  alt="Portrait"
  inks={["#ffe800", "#ff48b0", "#0078bf"]}
  screen="dots"
  misregistration={3}
  className="aspect-[4/5] w-96 bg-[#f7f3ea]"
/>
```

### How it works

Each ink is a layer that multiplies what is under it, the way translucent ink does on paper. Where pink and blue overlap they print purple, and where all three overlap they print close to black.

To split a photo into layers, each ink takes the share of the photo's missing light that it can absorb. One scale for all the inks is then solved per pixel, so the print matches the photo's brightness relative to the paper. Darks never oversaturate when inks overlap, and a neutral grey prints as every ink overlapping. With a single black ink and no grain, the print's brightness follows the photo's exactly.

Each layer then:

- shifts by its own small offset, up to `misregistration` CSS pixels, picked by `seed`;
- varies slightly in density across the sheet, like ink laid down unevenly;
- breaks into specks with `screen="grain"`: each CSS pixel prints solid or bare against a random threshold, so the layer keeps its average coverage and grain never shifts the tone;
- or prints as dots with `screen="dots"`, each ink at its own angle, with dot sizes calibrated so their area matches the tone.

On dark paper, the inks act as light instead: a layer brightens what is under it, and the brightest parts of the photo get the most ink. A photo keeps its tones on a black sheet.

#### Accessibility and performance

- The original `<img>` stays in the page with its text alternative and sets the component's size.
- While the image loads, the frame shows a soft pulse, and the effect fades in once its first frame is drawn. The plain image never flashes first.
- Without WebGL2, or when the image fails to load, the original `<img>` shows instead.
- Images from another origin need CORS headers for the effect. Without them, the image loads again without `crossOrigin` and shows unchanged.
- Every instance on the page shares one WebGL2 context, so a grid of dozens stays within the browser's context limit.
- An instance draws only when it is within 200px of the viewport, and only when its size, props, or theme change. Nothing animates.
- The `<img>` loads lazily. For an image above the fold, pass `loading="eager"`.
- The pixel ratio is capped at 2, and very large elements render at a lower ratio to stay under about 4 megapixels.

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| src | `string` |  | Image to print. Same-origin, or served with CORS headers for the effect to apply. |
| alt | `string` |  | Text alternative for the image. |
| inks | `[string] \| [string, string] \| [string, string, string]` | `["#ff48b0", "#0078bf"]` | Spot inks as CSS colors, in printing order, including `currentColor` and `var()`. |
| misregistration | `number` | `2` | Largest offset of each layer from the others, in CSS pixels. |
| grain | `number` | `0.4` | How much each layer breaks into specks, from 0 (smooth tone) to 1. |
| screen | `"grain" \| "dots"` | `"grain"` | How a layer turns tone into ink: random specks, or a dot screen at its own angle. |
| size | `number` | `6` | Dot screen period in CSS pixels, when `screen` is `"dots"`. |
| seed | `number` | `1` | Picks the misregistration and the speck pattern. |
| className | `string` |  | Classes on the root. Set size and aspect ratio here. `bg-*` sets the paper. |
