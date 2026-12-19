Rotates through a list of words with a vertical slide.

### When to use

- Headlines that cycle through audiences or use cases
- Short status words

### Usage

```tsx
import { WordRotate } from "@/components/ui/word-rotate"
```

```tsx
<WordRotate words={["Word", "Rotate"]} />
```

### Props

| Prop          | Type              | Default | Description                                   |
| ------------- | ----------------- | ------- | --------------------------------------------- |
| `className`   | `string`          | `-`     | The class name to be applied to the component |
| `duration`    | `number`          | `2500`  | Duration of the animation                     |
| `words`       | `string[]`        | `""`    | An array of words to rotate through           |
| `motionProps` | `HTMLMotionProps` | `{}`    | An object containing motion animation props   |
