"use client";

import Spinner from "@/registry/aistack/anim/dual-ring-spinner";

export default function DualRingSpinnerDemo() {
  return (
    <Spinner
      className="bg-linear-to-bl from-foreground to-accent"
      outerSize="h-8 w-8"
      childSize="h-6 w-6"
    />
  );
}
