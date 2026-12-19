"use client";

import { Copy, ThumbsDown, ThumbsUp } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Message,
  MessageAction,
  MessageActions,
  MessageAvatar,
  MessageContent,
} from "@/registry/aistack/chat/chat-message";

const ANSWER =
  "Here is what I can help with:\n\n- Answering questions\n- Explaining code\n- Drafting emails and docs\n\nWhat are you working on?";

export default function ChatMessageDemo() {
  const [liked, setLiked] = useState<boolean | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(ANSWER);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <Message className="justify-end">
        <MessageContent>Hi! What can you do?</MessageContent>
      </Message>
      <Message className="justify-start">
        <MessageAvatar src="" alt="Assistant" fallback="AI" />
        <div className="flex w-full flex-col gap-2">
          <MessageContent markdown className="bg-transparent p-0">
            {ANSWER}
          </MessageContent>
          <MessageActions className="self-end">
            <MessageAction tooltip={copied ? "Copied" : "Copy to clipboard"}>
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={handleCopy} aria-label="Copy">
                <Copy className={`size-4 ${copied ? "text-green-500" : ""}`} />
              </Button>
            </MessageAction>
            <MessageAction tooltip="Helpful">
              <Button
                variant="ghost"
                size="icon"
                aria-label="Helpful"
                className={`h-8 w-8 rounded-full ${liked === true ? "bg-green-100 text-green-600" : ""}`}
                onClick={() => setLiked(true)}
              >
                <ThumbsUp className="size-4" />
              </Button>
            </MessageAction>
            <MessageAction tooltip="Not helpful">
              <Button
                variant="ghost"
                size="icon"
                aria-label="Not helpful"
                className={`h-8 w-8 rounded-full ${liked === false ? "bg-red-100 text-red-600" : ""}`}
                onClick={() => setLiked(false)}
              >
                <ThumbsDown className="size-4" />
              </Button>
            </MessageAction>
          </MessageActions>
        </div>
      </Message>
    </div>
  );
}
