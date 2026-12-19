"use client";

import { Loader } from "@/registry/aistack/chat/chat-loader";

const VARIANTS = [
  "circular",
  "classic",
  "pulse",
  "pulse-dot",
  "dots",
  "typing",
  "wave",
  "bars",
  "terminal",
  "text-blink",
  "text-shimmer",
  "loading-dots",
] as const;

export default function ChatLoaderDemo() {
  return (
    <div className="grid w-full max-w-lg grid-cols-3 gap-4 sm:grid-cols-4">
      {VARIANTS.map((variant) => (
        <div key={variant} className="flex flex-col items-center justify-center gap-2 p-2">
          <div className="flex h-8 items-center">
            <Loader variant={variant} />
          </div>
          <span className="text-xs text-muted-foreground">{variant}</span>
        </div>
      ))}
    </div>
  );
}
