Scrambles letters before settling on the final text, on load or on hover.

### When to use

- Technical headings and labels
- Hacker or terminal themed UI

### Usage

```tsx
import { HyperText } from "@/components/ui/hyper-text"
```

```tsx
<HyperText>Hover me</HyperText>
```

### Props

| Prop             | Type                                                                                                       | Default | Description                                   |
| ---------------- | ---------------------------------------------------------------------------------------------------------- | ------- | --------------------------------------------- |
| `children`       | `string`                                                                                                   | `-`     | Text content to animate                       |
| `className`      | `string`                                                                                                   | `-`     | The class name to be applied to the component |
| `duration`       | `number`                                                                                                   | `800`   | Duration of the animation in milliseconds     |
| `delay`          | `number`                                                                                                   | `0`     | Delay before animation starts (in ms)         |
| `as`             | `"article" \| "div" \| "h1" \| "h2" \| "h3" \| "h4" \| "h5" \| "h6" \| "li" \| "p" \| "section" \| "span"` | `"div"` | Component to render as                        |
| `startOnView`    | `boolean`                                                                                                  | `false` | Start animation when component is in view     |
| `animateOnHover` | `boolean`                                                                                                  | `true`  | Enable hover animation                        |
| `characterSet`   | `string[]`                                                                                                 | `A-Z`   | Custom character set for scramble effect      |
