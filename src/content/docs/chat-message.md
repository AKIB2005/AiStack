### When to use

- User and assistant messages in a conversation
- Answers with copy, like and dislike actions

### Usage

```tsx
import { Message, MessageAvatar, MessageContent, MessageActions, MessageAction } from "@/components/ui/chat-message";

<Message>
  <MessageAvatar src="/bot.png" alt="Assistant" fallback="AI" />
  <MessageContent markdown>{answer}</MessageContent>
</Message>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| markdown (MessageContent) | `boolean` | `false` | Render content as markdown |
| src / alt / fallback (MessageAvatar) | `string` |  | Avatar image and initials |
| tooltip (MessageAction) | `ReactNode` |  | Required. Tooltip text |
| side (MessageAction) | `'top' \| 'bottom' \| 'left' \| 'right'` | `'top'` | Tooltip side |
