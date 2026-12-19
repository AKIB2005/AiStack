"use client";

import { TextLoop } from "@/registry/aistack/motion/text-loop";

export default function TextLoopDemo() {
  return (
    <TextLoop className="font-mono text-sm text-foreground">
      <span>How can I help you today?</span>
      <span>Generate a logo</span>
      <span>Create a component</span>
      <span>Draw a diagram</span>
    </TextLoop>
  );
}
