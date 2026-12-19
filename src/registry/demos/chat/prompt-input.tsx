"use client";

import { ArrowUp, Globe, Mic, Paperclip, Square } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  PromptInput,
  PromptInputAction,
  PromptInputActions,
  PromptInputTextarea,
} from "@/registry/aistack/chat/prompt-input";

export default function PromptInputDemo() {
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = () => {
    if (!input.trim()) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setInput("");
    }, 2000);
  };

  return (
    <PromptInput
      value={input}
      onValueChange={setInput}
      isLoading={isLoading}
      onSubmit={handleSubmit}
      className="w-full max-w-md"
    >
      <PromptInputTextarea placeholder="Ask me anything..." />
      <PromptInputActions className="flex items-center justify-between gap-2 pt-2">
        <div className="flex items-center gap-1">
          <PromptInputAction tooltip="Attach files">
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" aria-label="Attach files">
              <Paperclip className="size-4" />
            </Button>
          </PromptInputAction>
          <PromptInputAction tooltip="Search the web">
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" aria-label="Search the web">
              <Globe className="size-4" />
            </Button>
          </PromptInputAction>
          <PromptInputAction tooltip="Voice input">
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" aria-label="Voice input">
              <Mic className="size-4" />
            </Button>
          </PromptInputAction>
        </div>
        <PromptInputAction tooltip={isLoading ? "Stop generation" : "Send message"}>
          <Button variant="default" size="icon" className="h-8 w-8 rounded-full" onClick={handleSubmit} aria-label="Send">
            {isLoading ? <Square className="size-4 fill-current" /> : <ArrowUp className="size-4" />}
          </Button>
        </PromptInputAction>
      </PromptInputActions>
    </PromptInput>
  );
}
