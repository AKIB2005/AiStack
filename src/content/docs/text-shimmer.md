### When to use

- 'Generating…' or 'Thinking…' labels
- Subtle emphasis on a word

### Usage

```tsx
import { TextShimmer } from "@/components/ui/text-shimmer";

<TextShimmer duration={1.2}>Generating code…</TextShimmer>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | `string` |  | Required. Text |
| duration | `number` | `2` | Seconds per sweep |
| spread | `number` | `2` | Width of the highlight |
| as | `ElementType` | `'p'` | Rendered element |
| --base-color / --base-gradient-color | `CSS vars` |  | Set via className to recolor |
