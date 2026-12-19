### When to use

- Showing tool calls inside an assistant reply
- Debug views of agent runs

### Usage

```tsx
import { Tool } from "@/components/ui/tool-invocation";

<Tool toolPart={{ type: "database_query", state: "output-available", input: { table: "users" }, output: { count: 42 } }} />
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| toolPart | `ToolPart` |  | Required. { type, state, input?, output?, toolCallId?, errorText? } |
| state | `'input-streaming' \| 'input-available' \| 'output-available' \| 'output-error'` |  | Drives the badge and icon |
| defaultOpen | `boolean` | `false` | Start expanded |
| className | `string` |  | Classes on the card |
