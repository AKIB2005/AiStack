### When to use

- Waiting for the first token of a reply
- Inline status while a tool runs

### Usage

```tsx
import { Loader } from "@/components/ui/chat-loader";

<Loader variant="typing" />
<Loader variant="text-shimmer" text="Thinking" />
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| variant | `'circular' \| 'classic' \| 'pulse' \| 'pulse-dot' \| 'dots' \| 'typing' \| 'wave' \| 'bars' \| 'terminal' \| 'text-blink' \| 'text-shimmer' \| 'loading-dots'` | `'circular'` | Indicator style |
| size | `'sm' \| 'md' \| 'lg'` | `'md'` | Size |
| text | `string` | `'Thinking'` | Label for the text variants |
| className | `string` |  | Classes on the root |
