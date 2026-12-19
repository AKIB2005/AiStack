/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { FlickeringGrid } from "@/registry/aistack/fx/flickering-grid"

export default function FlickeringGridDemo() {
  return (
    <div className="bg-background relative h-[360px] w-full max-w-xl overflow-hidden rounded-xl border">
      <FlickeringGrid
        className="absolute inset-0 z-0 size-full"
        squareSize={4}
        gridGap={6}
        color="#6B7280"
        maxOpacity={0.5}
        flickerChance={0.1}
      />
    </div>
  )
}
