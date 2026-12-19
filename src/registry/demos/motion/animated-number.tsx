"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { AnimatedNumber } from "@/registry/aistack/motion/animated-number";

export default function AnimatedNumberDemo() {
  const [value, setValue] = useState(1000);

  return (
    <div className="flex items-center justify-center gap-4 text-foreground">
      <button
        type="button"
        aria-label="Decrement"
        onClick={() => setValue((prev) => prev - 100)}
        className="rounded-full border border-border p-2 hover:bg-muted"
      >
        <Minus className="h-4 w-4" />
      </button>
      <AnimatedNumber
        className="inline-flex w-32 items-center justify-center font-mono text-3xl font-light"
        springOptions={{ bounce: 0, duration: 1000 }}
        value={value}
      />
      <button
        type="button"
        aria-label="Increment"
        onClick={() => setValue((prev) => prev + 100)}
        className="rounded-full border border-border p-2 hover:bg-muted"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
