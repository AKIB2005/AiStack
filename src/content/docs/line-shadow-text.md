Heading text with a striped drop shadow that slowly drifts behind the letters.

### When to use

- Bold display headings and hero words
- Retro or editorial looks

### Usage

```tsx
import { LineShadowText } from "@/components/ui/line-shadow-text"
```

```tsx
<LineShadowText>AiStack</LineShadowText>
```

### Props

| Prop          | Type                                                                                                       | Default   | Description                            |
| ------------- | ---------------------------------------------------------------------------------------------------------- | --------- | -------------------------------------- |
| `shadowColor` | `string`                                                                                                   | `"black"` | The color of the shadow effect         |
| `children`    | `string`                                                                                                   | `-`       | The text to display with shadow effect |
| `as`          | `"article" \| "div" \| "h1" \| "h2" \| "h3" \| "h4" \| "h5" \| "h6" \| "li" \| "p" \| "section" \| "span"` | `"span"`  | The HTML element to render the text as |
