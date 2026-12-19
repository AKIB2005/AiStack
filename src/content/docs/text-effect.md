### When to use

- Hero headlines and taglines
- Text that should animate in and out with a trigger

### Usage

```tsx
import { TextEffect } from "@/components/ui/text-effect";

<TextEffect per="char" preset="fade">Animate your ideas</TextEffect>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | `string` |  | Required. Text |
| per | `'word' \| 'char' \| 'line'` | `'word'` | Unit that animates |
| preset | `'blur' \| 'fade-in-blur' \| 'scale' \| 'fade' \| 'slide'` | `'fade'` | Built-in animation |
| delay | `number` | `0` | Seconds before start |
| speedReveal / speedSegment | `number` | `1` | Speed multipliers |
| trigger | `boolean` | `true` | Show or hide (animates exit) |
| as | `keyof JSX.IntrinsicElements` | `'p'` | Rendered element |
| variants | `{ container?; item? }` |  | Custom variants |
