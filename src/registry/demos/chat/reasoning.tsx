"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Reasoning, ReasoningContent, ReasoningTrigger } from "@/registry/aistack/chat/reasoning";

const REASONING = `Planning the color correction:

1. The car is a deep blue metallic, so keep its saturation
2. The sky is overcast with neutral tones
3. The grass in the foreground reads too yellow
4. Shift white balance slightly cooler, then lift greens
5. Result: better contrast without looking processed`;

export default function ReasoningDemo() {
  const [text, setText] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearInterval(timer.current);
  }, []);

  const run = () => {
    setIsStreaming(true);
    setText("");
    let i = 0;
    timer.current = setInterval(() => {
      i += 2;
      setText(REASONING.slice(0, i));
      if (i >= REASONING.length && timer.current) {
        clearInterval(timer.current);
        setIsStreaming(false);
      }
    }, 25);
  };

  return (
    <div className="flex w-full max-w-md flex-col items-start gap-4">
      <Button variant="outline" size="sm" onClick={run} disabled={isStreaming}>
        {isStreaming ? "Thinking..." : "Generate reasoning"}
      </Button>
      <Reasoning isStreaming={isStreaming}>
        <ReasoningTrigger>Show reasoning</ReasoningTrigger>
        <ReasoningContent className="ml-2 border-l-2 border-l-border px-2 pb-1">
          {text || "Press the button to stream the model's reasoning."}
        </ReasoningContent>
      </Reasoning>
    </div>
  );
}
