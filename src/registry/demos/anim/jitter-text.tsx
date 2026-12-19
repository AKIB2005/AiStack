"use client";

import JitterText from "@/registry/aistack/anim/jitter-text";

export default function JitterTextDemo() {
  return (
    <JitterText
      text="Jitter Text"
      duration={0.6}
      className="text-6xl font-black"
    />
  );
}
