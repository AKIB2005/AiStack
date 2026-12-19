### Usage

With no `suggestions`, the component runs the demo above: pick a starter, watch it become your message, then pick a follow-up. Pass `suggestions` and `onSend` and it offers your prompts instead, above its own composer. Both a picked chip and a typed message go to `onSend`.

```tsx
"use client";

import { useChat } from "@ai-sdk/react";
import { MapIcon, PenLine } from "lucide-react";
import AISuggestions from "@/components/ui/ai-suggestions";

const STARTERS = [
  {
    text: "Plan a slow Saturday in Seochon",
    icon: <MapIcon />,
    tint: "text-emerald-600",
  },
  {
    text: "Draft a reply to my landlord about the deposit",
    label: "Draft a reply to my landlord",
    icon: <PenLine />,
    tint: "text-violet-600",
  },
];

export function EmptyChat() {
  const { messages, sendMessage } = useChat();
  if (messages.length > 0) {
    return null;
  }
  return (
    <AISuggestions
      onSend={(text) => sendMessage({ text })}
      suggestions={STARTERS}
    />
  );
}
```

Give a long prompt a short `label`: the chip shows the label and the composer preview shows the whole prompt. The preview only follows a mouse or keyboard focus, so a tap on a phone sends straight away.
