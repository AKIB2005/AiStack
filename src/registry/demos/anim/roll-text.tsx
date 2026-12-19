"use client";

import RollText from "@/registry/aistack/anim/roll-text";

export default function RollTextDemo() {
  return (
    <RollText
      text="Team member"
      stagger="character"
      staggerMs={32}
      durationMs={250}
      className="text-4xl tracking-tight text-foreground"
    />
  );
}
