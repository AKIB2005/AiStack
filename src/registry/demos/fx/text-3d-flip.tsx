/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import Text3DFlip from "@/registry/aistack/fx/text-3d-flip"

export default function Text3DFlipDemo() {
  return (
    <Text3DFlip
      className="bg-background font-serif text-4xl sm:text-5xl"
      textClassName="bg-background text-foreground"
      flipTextClassName="bg-background text-foreground"
      rotateDirection="top"
      staggerDuration={0.03}
      staggerFrom="first"
      transition={{ type: "spring", damping: 25, stiffness: 160 }}
    >
      Hover to flip every letter
    </Text3DFlip>
  )
}
