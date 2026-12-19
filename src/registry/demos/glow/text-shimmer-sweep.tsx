"use client";

import TextShimmer from "@/registry/aistack/glow/text-shimmer-sweep";

export default function TextShimmerSweepDemo() {
  return (
    <div className="flex flex-col items-center gap-3">
      <TextShimmer className="text-sm font-medium" duration={1.5}>
        Thinking through the plan...
      </TextShimmer>
      <TextShimmer
        as="h2"
        className="text-3xl font-semibold [--base-color:var(--color-blue-600)] [--base-gradient-color:var(--color-blue-200)]"
        duration={2.5}
      >
        Generating your page
      </TextShimmer>
    </div>
  );
}
