"use client";

import { useState } from "react";
import { ResponseStream } from "@/registry/aistack/chat/response-stream";

const TEXT =
  "This answer appears the way a model streams it: a few characters per frame, at a speed you control. Switch to fade mode and each word softly fades in instead.";

export default function ResponseStreamDemo() {
  const [mode, setMode] = useState<"typewriter" | "fade">("typewriter");
  const [run, setRun] = useState(0);

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="flex gap-2">
        {(["typewriter", "fade"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => {
              setMode(m);
              setRun((r) => r + 1);
            }}
            className={`rounded-md px-3 py-1 text-sm ${mode === m ? "bg-accent text-foreground" : "bg-muted text-muted-foreground"}`}
          >
            {m}
          </button>
        ))}
      </div>
      <div className="min-h-24 rounded-lg border border-border p-3">
        <ResponseStream key={`${mode}-${run}`} textStream={TEXT} mode={mode} speed={mode === "fade" ? 40 : 20} className="text-sm" />
      </div>
    </div>
  );
}
