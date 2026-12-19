### When to use

- Rotating words in a headline
- Example prompts cycling in an input placeholder

### Usage

```tsx
import { TextLoop } from "@/components/ui/text-loop";

<TextLoop>
  <span>Generate a logo</span>
  <span>Write a component</span>
</TextLoop>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | `ReactNode[]` |  | Required. Items to cycle |
| interval | `number` | `2` | Seconds per item |
| transition | `Transition` | `{ duration: 0.3 }` | Swap timing |
| variants | `Variants` |  | Enter and exit animation |
| trigger | `boolean` | `true` | Pause when false |
| onIndexChange | `(i) => void` |  | Called on each change |
