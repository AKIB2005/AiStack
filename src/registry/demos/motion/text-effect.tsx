"use client";

import { useState } from "react";
import { TextEffect } from "@/registry/aistack/motion/text-effect";

export default function TextEffectDemo() {
  const [run, setRun] = useState(0);
  return (
    <div className="flex flex-col items-center gap-4">
      <TextEffect key={run} per="char" preset="fade" className="text-2xl font-medium text-foreground">
        Animate your ideas, one letter at a time
      </TextEffect>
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
