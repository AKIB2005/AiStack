### When to use

- Model switches, policy notices, errors and warnings in a chat

### Usage

```tsx
import { SystemMessage } from "@/components/ui/system-message";

<SystemMessage variant="warning" cta={{ label: "Retry", onClick: retry }}>
  The tool call timed out.
</SystemMessage>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| variant | `'action' \| 'error' \| 'warning'` | `'action'` | Tone |
| fill | `boolean` | `false` | Filled background |
| icon | `ReactNode` |  | Custom icon |
| isIconHidden | `boolean` | `false` | Hide the icon |
| cta | `{ label; onClick?; variant? }` |  | Optional action button |
