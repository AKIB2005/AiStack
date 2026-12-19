### When to use

- The input box of a chat or agent UI

### Usage

```tsx
import { PromptInput, PromptInputTextarea, PromptInputActions, PromptInputAction } from "@/components/ui/prompt-input";

<PromptInput value={value} onValueChange={setValue} onSubmit={send} isLoading={loading}>
  <PromptInputTextarea placeholder="Ask anything" />
  <PromptInputActions>
    <PromptInputAction tooltip="Send"><button>Send</button></PromptInputAction>
  </PromptInputActions>
</PromptInput>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| value / onValueChange | `string / (v) => void` |  | Controlled text |
| onSubmit | `() => void` |  | Called on Enter |
| isLoading | `boolean` | `false` | Busy state |
| maxHeight | `number \| string` | `240` | Max textarea height |
| disabled | `boolean` | `false` | Disable input |
| disableAutosize (Textarea) | `boolean` | `false` | Fixed height |
