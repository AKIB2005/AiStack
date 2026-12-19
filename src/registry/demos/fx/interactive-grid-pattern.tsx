/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { cn } from "@/lib/utils"
import { InteractiveGridPattern } from "@/registry/aistack/fx/interactive-grid-pattern"

export default function InteractiveGridPatternDemo() {
  return (
    <div className="bg-background relative flex h-[360px] w-full max-w-xl flex-col items-center justify-center overflow-hidden rounded-xl border">
      <InteractiveGridPattern
        className={cn(
          "[mask-image:radial-gradient(340px_circle_at_center,white,transparent)]",
          "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12"
        )}
      />
      <p className="pointer-events-none relative text-sm font-medium">Move your pointer over the grid</p>
    </div>
  )
}
