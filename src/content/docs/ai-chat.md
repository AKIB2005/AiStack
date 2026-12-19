### Usage

With no `messages`, the component runs the demo above: send the drafted question, scroll up while the reply streams, and the pill brings you back down. Pass `messages` and `status` from `useChat` and it draws your conversation instead, calling `onSend`, `onStop`, `onRetry` and `onFeedback` for you to act on.

When you send, your message moves to the top of the thread and the reply is written into the space under it. Nothing scrolls while the reply streams, so whatever you are reading stays still. If you scroll away, a pill offers to bring you back, and says "New reply" while the answer is still being written below.

```tsx
"use client";

import { useChat } from "@ai-sdk/react";
import AIChat from "@/components/ui/ai-chat";

export function Chat() {
  const { messages, status, sendMessage, stop, regenerate } = useChat();

  return (
    <AIChat
      messages={messages.map((message) => ({
        id: message.id,
        role: message.role === "user" ? "user" : "assistant",
        text: message.parts
          .map((part) => (part.type === "text" ? part.text : ""))
          .join(""),
      }))}
      onRetry={(id) => regenerate({ messageId: id })}
      onSend={(text) => sendMessage({ text })}
      onStop={stop}
      status={status}
    />
  );
}
```

The root carries `data-state` with the status (`ready`, `submitted`, `streaming` or `error`). Its height is 560px by default; pass a `className` such as `h-full` to fill your layout.
