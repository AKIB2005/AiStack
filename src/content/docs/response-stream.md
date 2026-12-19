### When to use

- Simulating or rendering streamed answers
- Typewriter intros

### Usage

```tsx
import { ResponseStream } from "@/components/ui/response-stream";

<ResponseStream textStream={text} mode="fade" speed={40} />
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| textStream | `string \| AsyncIterable<string>` |  | Required. Text or stream |
| mode | `'typewriter' \| 'fade'` | `'typewriter'` | Reveal style |
| speed | `number` | `20` | 1 (slow) to 100 (fast) |
| onComplete | `() => void` |  | Called when done |
| as | `keyof JSX.IntrinsicElements` | `'div'` | Rendered element |
| fadeDuration / segmentDelay / characterChunkSize | `number` |  | Fine-tune timing |
