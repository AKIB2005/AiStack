"use client";

import { useState } from "react";
import { TextRoll } from "@/registry/aistack/motion/text-roll";

export default function TextRollDemo() {
  const [run, setRun] = useState(0);
  return (
    <div className="flex flex-col items-center gap-4">
      <TextRoll key={run} className="text-4xl text-foreground">
        Ship it today
      </TextRoll>
      <button
        type="button"
        onClick={() => setRun((r) => r + 1)}
        className="rounded-md border border-border px-3 py-1.5 text-sm text-foreground hover:bg-muted"
      >
        Replay
      </button>
    </div>
  );
}
