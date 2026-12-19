### When to use

- Big display words and logos that need a short flourish

### Usage

```tsx
import { TextRoll } from "@/components/ui/text-roll";

<TextRoll className="text-4xl">Ship it today</TextRoll>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | `string` |  | Required. Text |
| duration | `number` | `0.5` | Seconds per letter |
| getEnterDelay / getExitDelay | `(i) => number` |  | Stagger per letter |
| transition | `Transition` | `{ ease: 'easeIn' }` | Letter transition |
| onAnimationComplete | `() => void` |  | Called when done |
