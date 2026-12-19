### When to use

- Short status labels while a model or tool works

### Usage

```tsx
import { TextShimmer } from "@/components/ui/thinking-shimmer";

<TextShimmer>Searching 14 sources</TextShimmer>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | `ReactNode` |  | Required. Text |
| duration | `number` | `4` | Seconds per sweep |
| spread | `number` | `20` | Highlight width in % |
| as | `string` | `'span'` | Rendered element |
