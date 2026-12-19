"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";

import TextAnimate from "@/registry/aistack/studio/text-animate-staggered";

const types = [
  "whipInUp",
  "fadeInUp",
  "popIn",
  "shiftInUp",
  "rollIn",
  "whipIn",
  "calmInUp",
  "fadeIn",
] as const;

export default function TextAnimateStaggeredDemo() {
  const [type, setType] = useState<(typeof types)[number]>("whipInUp");
  const [run, setRun] = useState(0);

  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-4">
      <div className="flex flex-wrap justify-center gap-1.5">
        {types.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => {
              setType(t);
              setRun((r) => r + 1);
            }}
            className={`rounded-full border px-2.5 py-1 text-xs ${
              t === type ? "bg-foreground text-background" : "hover:bg-muted"
            }`}
          >
            {t}
          </button>
        ))}
        <button
          type="button"
          aria-label="Replay"
          onClick={() => setRun((r) => r + 1)}
          className="hover:bg-muted rounded-full border p-1.5"
        >
          <RotateCcw className="size-3.5" />
        </button>
      </div>
      <TextAnimate key={`${type}-${run}`} text="Ship it today" type={type} />
    </div>
  );
}
