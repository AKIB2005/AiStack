### When to use

- While a reasoning model thinks before answering

### Usage

```tsx
import { ThinkingBar } from "@/components/ui/thinking-bar";

<ThinkingBar text="Thinking" onStop={answerNow} onClick={openReasoning} />
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| text | `string` | `'Thinking'` | Shimmering label |
| onStop | `() => void` |  | Shows the stop button when set |
| stopLabel | `string` | `'Answer now'` | Stop button text |
| onClick | `() => void` |  | Makes the label clickable |
