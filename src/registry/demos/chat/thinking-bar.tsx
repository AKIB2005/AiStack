"use client";

import { useState } from "react";
import { ThinkingBar } from "@/registry/aistack/chat/thinking-bar";

export default function ThinkingBarDemo() {
  const [status, setStatus] = useState<"thinking" | "skipped" | "expanded">("thinking");

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      {status === "thinking" ? (
        <ThinkingBar
          text="Deep reasoning in progress"
          stopLabel="Skip thinking"
          onStop={() => setStatus("skipped")}
          onClick={() => setStatus("expanded")}
        />
      ) : (
        <button
          type="button"
          onClick={() => setStatus("thinking")}
          className="self-start text-sm text-muted-foreground underline underline-offset-4"
        >
          {status === "skipped" ? "Thinking skipped. Restart" : "Details opened. Restart"}
        </button>
      )}
    </div>
  );
}
