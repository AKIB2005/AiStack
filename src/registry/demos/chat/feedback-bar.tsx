"use client";

import { Info } from "lucide-react";
import { useState } from "react";
import { FeedbackBar } from "@/registry/aistack/chat/feedback-bar";

export default function FeedbackBarDemo() {
  const [state, setState] = useState<"open" | "thanks" | "closed">("open");

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-4">
      {state === "open" ? (
        <FeedbackBar
          title="Was this response helpful?"
          icon={<Info className="size-4 text-primary" />}
          onHelpful={() => setState("thanks")}
          onNotHelpful={() => setState("thanks")}
          onClose={() => setState("closed")}
        />
      ) : (
        <button
          type="button"
          onClick={() => setState("open")}
          className="text-sm text-muted-foreground underline underline-offset-4"
        >
          {state === "thanks" ? "Thanks for the feedback. Show again" : "Show again"}
        </button>
      )}
    </div>
  );
}
