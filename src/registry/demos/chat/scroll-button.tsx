"use client";

import { ChatContainerContent, ChatContainerRoot } from "@/registry/aistack/chat/chat-container";
import { ScrollButton } from "@/registry/aistack/chat/scroll-button";

const ITEMS = Array.from({ length: 20 }, (_, i) => ({
  title: `Message ${i + 1}`,
  body: i % 2 ? "Here is the follow-up you asked for." : "Can you check the latest build logs?",
}));

export default function ScrollButtonDemo() {
  return (
    <div className="relative flex h-[340px] w-full max-w-md flex-col overflow-hidden rounded-lg border border-border">
      <ChatContainerRoot className="relative h-full w-full">
        <ChatContainerContent className="w-full">
          {ITEMS.map((item) => (
            <div key={item.title} className="border-b border-border p-3">
              <h3 className="text-sm font-medium">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.body}</p>
            </div>
          ))}
        </ChatContainerContent>
        <div className="absolute right-4 bottom-4">
          <ScrollButton />
        </div>
      </ChatContainerRoot>
    </div>
  );
}
