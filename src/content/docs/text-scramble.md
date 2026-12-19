### When to use

- Technical headings, hover effects on links, reveal of codes

### Usage

```tsx
import { TextScramble } from "@/components/ui/text-scramble";

<TextScramble>Access granted</TextScramble>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | `string` |  | Required. Final text |
| duration | `number` | `0.8` | Seconds to settle |
| speed | `number` | `0.04` | Seconds per frame |
| characterSet | `string` | `A–Z a–z 0–9` | Random characters used |
| trigger | `boolean` | `true` | Run again when it turns true |
| onScrambleComplete | `() => void` |  | Called when done |
| as | `ElementType` | `'p'` | Rendered element |
