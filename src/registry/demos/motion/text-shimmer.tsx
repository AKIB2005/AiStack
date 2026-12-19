"use client";

import { TextShimmer } from "@/registry/aistack/motion/text-shimmer";

export default function TextShimmerDemo() {
  return (
    <TextShimmer
      duration={1.2}
      className="text-xl font-medium [--base-color:var(--color-blue-600)] [--base-gradient-color:var(--color-blue-200)] dark:[--base-color:var(--color-blue-700)] dark:[--base-gradient-color:var(--color-blue-400)]"
    >
      Hi, how are you?
    </TextShimmer>
  );
}
