### When to use

- Rendering model answers as they stream

### Usage

```tsx
import { Markdown } from "@/components/ui/markdown-renderer";

<Markdown>{answer}</Markdown>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | `string` |  | Required. Markdown text |
| id | `string` |  | Stable id used for block keys |
| components | `Partial<Components>` | `code blocks` | Override how elements render |
| className | `string` |  | Classes on the wrapper |
