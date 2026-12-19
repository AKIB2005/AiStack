An infinite scrolling row or column of any content, with reverse, vertical and pause-on-hover options.

### When to use

- Logo walls and testimonial rows
- Ticker-style feature lists

### Usage

```tsx
import { Marquee } from "@/components/ui/infinite-marquee"
```

```tsx
<Marquee>
  <span>Next.js</span>
  <span>React</span>
  <span>TypeScript</span>
  <span>Tailwind CSS</span>
</Marquee>
```

### Props

`Marquee` also accepts all standard `div` props.

| Prop           | Type              | Default | Description                                                                        |
| -------------- | ----------------- | ------- | ---------------------------------------------------------------------------------- |
| `className`    | `string`          | `-`     | The class name to apply to the component.                                          |
| `reverse`      | `boolean`         | `false` | Whether or not to reverse the direction of the marquee.                            |
| `pauseOnHover` | `boolean`         | `false` | Whether to pause the marquee when hovered or when a child receives keyboard focus. |
| `vertical`     | `boolean`         | `false` | Whether or not to display the marquee vertically.                                  |
| `children`     | `React.ReactNode` | `-`     | The content to display in the marquee.                                             |
| `repeat`       | `number`          | `4`     | The number of times to repeat the content.                                         |

Duplicate tracks (`repeat > 1`) are marked `aria-hidden="true"` so screen readers announce marquee items once. Animation stops automatically when `prefers-reduced-motion: reduce` is enabled. Customize animation speed and spacing with the `--duration` (default `40s`) and `--gap` (default `1rem`) CSS variables.
