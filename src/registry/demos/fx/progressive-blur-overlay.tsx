/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { ScrollArea } from "@/components/ui/scroll-area"
import { ProgressiveBlur } from "@/registry/aistack/fx/progressive-blur-overlay"

const items = [
  "Set up the repository",
  "Add authentication",
  "Design the onboarding flow",
  "Write integration tests",
  "Connect billing",
  "Ship the beta",
  "Collect feedback",
  "Fix the top ten bugs",
  "Launch publicly",
  "Plan the next release",
]

export default function ProgressiveBlurDemo() {
  return (
    <div className="relative w-full max-w-sm rounded-xl border">
      <ScrollArea className="relative h-[340px] overflow-hidden">
        <div className="flex flex-col gap-2 p-4">
          {items.map((item, index) => (
            <div key={item} className="bg-card flex h-16 w-full items-center gap-3 rounded-xl border px-4 text-sm">
              <span className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-full text-xs">
                {index + 1}
              </span>
              {item}
            </div>
          ))}
        </div>
        <ProgressiveBlur position="bottom" height="40%" />
      </ScrollArea>
    </div>
  )
}
