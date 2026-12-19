A colored band sweeps across text, leaving a gradient shine before it settles on the base color.

### When to use

- Hero headings that should land with a flourish
- Product names and short taglines

### Usage

```tsx
import { SweepTextReveal } from "@/components/ui/sweep-text-reveal"
```

```tsx
<SweepTextReveal text="AiStack" />
```

```tsx
<h1 className="text-3xl font-semibold">
  Learn to{" "}
  <SweepTextReveal
    repeat
    repeatDelay={1.2}
    text={["build faster", "ship smarter", "scale easier"]}
  />
</h1>
```

### Props

| Prop          | Type                 | Default                                                   | Description                                                                     |
| ------------- | -------------------- | --------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `text`        | `string \| string[]` | —                                                         | Text to display. Use an array to rotate between strings when `repeat` is on.    |
| `colors`      | `string[]`           | `["#c679c4", "#fa3d1d", "#ffb005", "#e1e1fe", "#0358f7"]` | Colors in the sweeping gradient band.                                           |
| `textColor`   | `string`             | `var(--foreground)`                                       | Solid text color after the animation (matches your theme by default).           |
| `duration`    | `number`             | `1.5`                                                     | Sweep duration in seconds.                                                      |
| `delay`       | `number`             | `0`                                                       | Delay before the sweep starts, in seconds.                                      |
| `repeat`      | `boolean`            | `false`                                                   | When `text` is an array, advance to the next string after each cycle.           |
| `repeatDelay` | `number`             | `0.5`                                                     | Pause in seconds before replaying or advancing (when `repeat` is true).         |
| `startOnView` | `boolean`            | `true`                                                    | Start the animation when the element enters the viewport.                       |
| `once`        | `boolean`            | `true`                                                    | Play only the first time (when `startOnView` is used).                          |
| `className`   | `string`             | —                                                         | Additional CSS classes on the root `span`.                                      |
| `fixedWidth`  | `boolean`            | `false`                                                   | Lock width to the widest string when `text` is an array to reduce layout shift. |
