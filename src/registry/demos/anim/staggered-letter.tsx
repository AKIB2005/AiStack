"use client";

import StaggeredLetter from "@/registry/aistack/anim/staggered-letter";

export default function StaggeredLetterDemo() {
  return (
    <StaggeredLetter text="AiStack" delay={0.09} applyMask direction="drop" />
  );
}
