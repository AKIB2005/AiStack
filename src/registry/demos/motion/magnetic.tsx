"use client";

import { Magnetic } from "@/registry/aistack/motion/magnetic";

const springOptions = { bounce: 0.1 };

export default function MagneticDemo() {
  return (
    <Magnetic intensity={0.2} springOptions={springOptions} actionArea="global" range={200}>
      <button
        type="button"
        className="inline-flex items-center rounded-lg border border-border bg-muted px-4 py-2 text-sm text-foreground transition-all duration-200 hover:bg-accent"
      >
        <Magnetic intensity={0.1} springOptions={springOptions} actionArea="global" range={200}>
          <span>Move your pointer near me</span>
        </Magnetic>
      </button>
    </Magnetic>
  );
}
