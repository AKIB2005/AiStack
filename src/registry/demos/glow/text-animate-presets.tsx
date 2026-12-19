"use client";

import { useState } from "react";

import { TextAnimate } from "@/registry/aistack/glow/text-animate-presets";

const presets = [
  "blurInUp",
  "fadeIn",
  "slideUp",
  "slideLeft",
  "scaleUp",
  "blurIn",
] as const;

export default function TextAnimatePresetsDemo() {
  const [preset, setPreset] = useState<(typeof presets)[number]>("blurInUp");

  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-6">
      <div className="flex flex-wrap justify-center gap-1.5">
        {presets.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPreset(p)}
            className={`rounded-full border px-2.5 py-1 text-xs ${
              p === preset ? "bg-foreground text-background" : "hover:bg-muted"
            }`}
          >
            {p}
          </button>
        ))}
      </div>
      <TextAnimate
        key={preset}
        animation={preset}
        by="word"
        as="h2"
        className="text-center text-3xl font-semibold tracking-tight"
      >
        Every word arrives on cue
      </TextAnimate>
    </div>
  );
}
