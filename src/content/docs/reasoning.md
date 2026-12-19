### When to use

- Showing thinking tokens next to an answer

### Usage

```tsx
import { Reasoning, ReasoningTrigger, ReasoningContent } from "@/components/ui/reasoning";

<Reasoning isStreaming={streaming}>
  <ReasoningTrigger>Show reasoning</ReasoningTrigger>
  <ReasoningContent markdown>{reasoning}</ReasoningContent>
</Reasoning>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| isStreaming | `boolean` |  | Opens while true, closes when done |
| open / onOpenChange | `boolean / (o) => void` |  | Controlled state |
| markdown (Content) | `boolean` | `false` | Render content as markdown |
| contentClassName (Content) | `string` |  | Classes on the inner text |
