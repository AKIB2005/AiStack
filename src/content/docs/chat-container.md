### When to use

- The message list of any chat or assistant UI

### Usage

```tsx
import { ChatContainerRoot, ChatContainerContent, ChatContainerScrollAnchor } from "@/components/ui/chat-container";

<ChatContainerRoot className="h-96">
  <ChatContainerContent className="space-y-4 p-4">
    {messages.map((m) => <Message key={m.id} {...m} />)}
  </ChatContainerContent>
  <ChatContainerScrollAnchor />
</ChatContainerRoot>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| className | `string` |  | Classes on root and content |
| children | `ReactNode` |  | Messages |
| ChatContainerScrollAnchor |  |  | Optional element kept at the very bottom |
