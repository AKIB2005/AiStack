"use client";

import {
  OpenIn,
  OpenInChatGPT,
  OpenInClaude,
  OpenInContent,
  OpenInCursor,
  OpenInLabel,
  OpenInScira,
  OpenInSeparator,
  OpenInT3,
  OpenInTrigger,
} from "@/registry/aistack/agent-kit/open-in-chat-menu";

const query = "How do I add passwordless email login to a Next.js app?";

export default function OpenInChatMenuDemo() {
  return (
    <div className="flex flex-col items-center gap-3">
      <p className="max-w-xs text-center text-muted-foreground text-sm">“{query}”</p>
      <OpenIn query={query}>
        <OpenInTrigger />
        <OpenInContent>
          <OpenInLabel>Ask this in</OpenInLabel>
          <OpenInSeparator />
          <OpenInChatGPT />
          <OpenInClaude />
          <OpenInCursor />
          <OpenInT3 />
          <OpenInScira />
        </OpenInContent>
      </OpenIn>
    </div>
  );
}
