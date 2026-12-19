/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { cn } from "@/lib/utils"
import { AnimatedGridPattern } from "@/registry/aistack/fx/animated-grid-pattern"

export default function AnimatedGridPatternDemo() {
  return (
    <div className="bg-background relative flex h-[360px] w-full max-w-xl items-center justify-center overflow-hidden rounded-xl border p-20">
      <p className="relative z-10 text-4xl font-semibold tracking-tighter">Animated Grid</p>
      <AnimatedGridPattern
        numSquares={30}
        maxOpacity={0.1}
        duration={3}
        repeatDelay={1}
        className={cn(
          "mask-[radial-gradient(360px_circle_at_center,white,transparent)]",
          "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12"
        )}
      />
    </div>
  )
}
