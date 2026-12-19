"use client";

import { TextShimmer } from "@/registry/aistack/chat/thinking-shimmer";

export default function ThinkingShimmerDemo() {
  return (
    <div className="flex flex-col items-start gap-3">
      <TextShimmer className="text-sm">Calculating tokens</TextShimmer>
      <TextShimmer className="text-sm" duration={2}>
        Searching 14 sources
      </TextShimmer>
      <TextShimmer className="text-base font-medium" spread={40}>
        Writing the summary
      </TextShimmer>
    </div>
  );
}
