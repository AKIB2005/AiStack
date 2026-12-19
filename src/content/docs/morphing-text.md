Cycles through a list of words by melting one into the next with a blur and threshold filter.

### When to use

- Hero headings that rotate through use cases
- Short words; long sentences become hard to read

### Usage

```tsx
import { MorphingText } from "@/components/ui/morphing-text"
```

```tsx
<MorphingText texts={["Hello", "World"]} />
```

### Props

| Prop        | Type       | Default | Description                          |
| ----------- | ---------- | ------- | ------------------------------------ |
| `texts`     | `string[]` | `[]`    | Array of texts to morph between      |
| `className` | `string?`  | `""`    | Additional classes for the container |

This `MorphingText` component dynamically transitions between an array of text strings, creating a smooth, engaging visual effect.
