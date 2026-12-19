/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { ScrollProgress } from "@/registry/aistack/fx/page-scroll-progress"

export default function ScrollProgressDemo() {
  return (
    <div className="flex flex-col items-center gap-2 p-4 text-center">
      <ScrollProgress className="top-0" />
      <p className="font-semibold">Scroll the page</p>
      <p className="text-muted-foreground max-w-xs text-sm">
        The gradient bar pinned to the top of the window fills as you scroll.
      </p>
    </div>
  )
}
