### Usage

With no `steps`, the component plays the demo above. Pass `steps` and `streaming` and it draws your model's reasoning instead: `thought` steps for its own text, and `search` or `read` steps for the tools it called while thinking. The last step is the live one while `streaming` is true, and the header counts the seconds. When `streaming` turns false the chain folds into "Thought for Ns" a beat later, and the answer shows.

```tsx
"use client";

import { useChat } from "@ai-sdk/react";
import { isToolUIPart, type UIMessage } from "ai";
import AIReasoning, {
  type ReasoningStep,
} from "@/components/ui/ai-reasoning";

function AssistantMessage({ message }: { message: UIMessage }) {
  const steps: ReasoningStep[] = [];
  let answer = "";
  let thinking = false;

  message.parts.forEach((part, i) => {
    if (part.type === "reasoning") {
      steps.push({ id: `${message.id}-${i}`, kind: "thought", text: part.text });
      thinking ||= part.state === "streaming";
    } else if (isToolUIPart(part) && part.type === "tool-web_search") {
      steps.push({
        id: part.toolCallId,
        kind: "search",
        text: (part.input as { query?: string } | undefined)?.query ?? "",
        sources: part.state === "output-available" ? part.output.results : [],
      });
    } else if (part.type === "text") {
      answer += part.text;
    }
  });

  return <AIReasoning answer={answer} steps={steps} streaming={thinking} />;
}

export function Chat() {
  const { messages } = useChat();
  return messages.map((message) =>
    message.role === "assistant" ? (
      <AssistantMessage key={message.id} message={message} />
    ) : null
  );
}
```

A reply that was already done when it mounts starts folded. Pass `seconds` to show how long it thought, since the component can only time what it saw. The root carries `data-state="streaming"` or `"done"`, and each step `data-kind` and `data-state`.
