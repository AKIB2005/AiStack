/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { cn } from "@/lib/utils"
import { GridPattern } from "@/registry/aistack/fx/svg-grid-pattern"

export default function GridPatternDemo() {
  return (
    <div className="bg-background relative flex h-[360px] w-full max-w-xl flex-col items-center justify-center overflow-hidden rounded-xl border">
      <GridPattern
        squares={[
          [4, 4],
          [5, 1],
          [8, 2],
          [5, 3],
          [5, 5],
          [10, 10],
          [12, 15],
          [15, 10],
        ]}
        className={cn(
          "[mask-image:radial-gradient(320px_circle_at_center,white,transparent)]",
          "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12"
        )}
      />
      <p className="relative text-3xl font-semibold tracking-tighter">Grid Pattern</p>
    </div>
  )
}
