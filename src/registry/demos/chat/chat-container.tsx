"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ChatContainerContent, ChatContainerRoot } from "@/registry/aistack/chat/chat-container";
import { Markdown } from "@/registry/aistack/chat/markdown-renderer";
import { Message, MessageAvatar, MessageContent } from "@/registry/aistack/chat/chat-message";

type Msg = { id: number; role: "user" | "assistant"; content: string };

const REPLY =
  "Sure. `auto-fit` fits as many columns as the row allows, and `minmax(240px, 1fr)` keeps each one at least 240px wide while sharing the leftover space. Together they give you a responsive grid without a single media query.";

export default function ChatContainerDemo() {
  const [messages, setMessages] = useState<Msg[]>([
    { id: 1, role: "user", content: "How do I make a responsive card grid?" },
    {
      id: 2,
      role: "assistant",
      content:
        "Use CSS Grid:\n\n```css\n.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 1rem;\n}\n```\n\nCards wrap onto new rows as the container narrows.",
    },
    { id: 3, role: "user", content: "Can you explain auto-fit and minmax?" },
  ]);
  const [isStreaming, setIsStreaming] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearInterval(timer.current);
  }, []);

  const stream = () => {
    if (isStreaming) return;
    setIsStreaming(true);
    const id = Date.now();
    setMessages((prev) => [...prev, { id, role: "assistant", content: "" }]);
    let i = 0;
    timer.current = setInterval(() => {
      i += 3;
      setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, content: REPLY.slice(0, i) } : m)));
      if (i >= REPLY.length && timer.current) {
        clearInterval(timer.current);
        setIsStreaming(false);
      }
    }, 30);
  };

  return (
    <div className="flex h-[380px] w-full max-w-lg flex-col overflow-hidden rounded-xl border border-border">
      <div className="flex items-center justify-between border-b border-border p-3">
        <span className="text-sm font-medium">Assistant</span>
        <Button size="sm" onClick={stream} disabled={isStreaming}>
          {isStreaming ? "Streaming..." : "Stream a reply"}
        </Button>
      </div>
      <ChatContainerRoot className="flex-1">
        <ChatContainerContent className="space-y-4 p-4">
          {messages.map((message) =>
            message.role === "assistant" ? (
              <Message key={message.id} className="justify-start">
                <MessageAvatar src="" alt="Assistant" fallback="AI" />
                <div className="max-w-[80%] rounded-lg bg-secondary p-2 text-sm text-foreground">
                  <Markdown>{message.content}</Markdown>
                </div>
              </Message>
            ) : (
              <Message key={message.id} className="justify-end">
                <MessageContent className="max-w-[80%] bg-primary text-sm text-primary-foreground">
                  {message.content}
                </MessageContent>
              </Message>
            ),
          )}
        </ChatContainerContent>
      </ChatContainerRoot>
    </div>
  );
}
