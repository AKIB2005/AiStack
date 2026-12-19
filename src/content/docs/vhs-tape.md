### When to use

- Plays an image back as worn tape with soft luma, color bleed, jitter, a tracking band and dropouts.

### Usage

```tsx
import VhsTape from "@/components/ui/vhs-tape";

<VhsTape src="/holiday.jpg" alt="Holiday photo" className="aspect-[4/3] w-[32rem]" />
```

Colors come from the source. `wear` ages the whole tape at once, and `bleed` and `tracking` tune the color smear and the tracking band on their own:

```tsx
<VhsTape
  src="/holiday.jpg"
  alt="Holiday photo"
  wear={0.9}
  bleed={14}
  tracking={0.8}
  className="aspect-[4/3] w-[32rem]"
/>
```

Pass `media="video"` and a video URL to play a clip from tape. The video is muted, looped, and inline.

### How it works

The picture is split into brightness and color, the way tape records it. Brightness is softened with a short horizontal blur and a faint edge ring. Color is averaged across a run of pixels to its left, starting a fixed distance away, so it smears to the right and sits slightly off the picture. `bleed` sets that distance in CSS pixels.

The tape is drawn as lines two CSS pixels tall, and the noise changes 30 times a second:

- Every line shifts sideways by a small random amount, plus a slow wobble.
- A tracking band drifts up the frame. Inside it, lines tear far to the side and fill with noise. `tracking` sets its height and strength.
- The bottom 2% of lines shift right with noise, where the playback heads switch.
- Now and then, a line picks up a dropout: a thin white streak that fades along its length.
- Fine grain covers the whole picture.

`wear` scales the jitter, grain, dropouts, and tracking strength together. At 0, a light grain and the head-switching noise remain, and dropouts stop. Grain and band noise average to zero, and the sideways shifts move the picture without changing its brightness. Dropouts are too rare to register, so a flat grey keeps its brightness within a fraction of a percent.

While motion is allowed, the tape plays. Reduced motion draws one still frame with the same jitter, tracking band, and grain every time. A video pauses on that frame instead of advancing.

#### Accessibility and performance

- The original `<img>` or `<video>` stays in the page with its text alternative and sets the component's size.
- While the media loads, the frame shows a soft pulse, and the picture fades in once its first frame is drawn. The plain media never flashes first.
- Without WebGL2, or when the media fails to load, that element shows instead.
- Images and video from another origin need CORS headers for the effect. Without them, the media loads again without `crossOrigin` and shows unchanged.
- Every instance on the page shares one WebGL2 context and one animation clock, so a grid of dozens stays within the browser's context limit.
- An instance draws only when it is within 200px of the viewport. A still image is uploaded once. A playing video uploads the current frame while it is on screen.
- The clock stops when the operating system asks for reduced motion, and the tape draws a single frame.
- The `<img>` loads lazily. For an image above the fold, pass `loading="eager"`.
- The pixel ratio is capped at 2, and very large elements render at a lower ratio to stay under about 4 megapixels.

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| src | `string` |  | Image or video to show. Same-origin, or served with CORS headers for the effect to apply. |
| alt | `string` |  | Text alternative for the image, or the video's label. |
| media | `"image" \| "video"` | `"image"` | Still image or a muted looping video. |
| wear | `number` | `0.5` | Age of the tape, from 0 to 1. Scales line jitter, grain, dropouts, and tracking strength together. At 0, a light grain and head-switching noise remain. |
| bleed | `number` | `6` | How far color smears to the right, in CSS pixels, from 0 to 32. |
| tracking | `number` | `0.4` | Height and strength of the tracking band, from 0 to 1. 0 turns it off. |
| className | `string` |  | Classes on the root. Set size and aspect ratio here. |
