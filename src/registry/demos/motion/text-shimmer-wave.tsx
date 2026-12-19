"use client";

import { TextShimmerWave } from "@/registry/aistack/motion/text-shimmer-wave";

export default function TextShimmerWaveDemo() {
  return (
    <TextShimmerWave className="font-mono text-sm" duration={1}>
      Generating code...
    </TextShimmerWave>
  );
}
