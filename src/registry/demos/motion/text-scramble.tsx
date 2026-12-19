"use client";

import { useState } from "react";
import { TextScramble } from "@/registry/aistack/motion/text-scramble";

export default function TextScrambleDemo() {
  const [isTrigger, setIsTrigger] = useState(false);

  return (
    <a href="#" className="text-muted-foreground transition-colors hover:text-foreground" onClick={(e) => e.preventDefault()}>
      <TextScramble
        className="font-mono text-sm"
        as="span"
        speed={0.01}
        trigger={isTrigger}
        onHoverStart={() => setIsTrigger(true)}
        onScrambleComplete={() => setIsTrigger(false)}
      >
        Hover to decode: system status nominal
      </TextScramble>
    </a>
  );
}
