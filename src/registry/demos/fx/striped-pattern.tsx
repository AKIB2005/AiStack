/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { StripedPattern } from "@/registry/aistack/fx/striped-pattern"

export default function StripedPatternDemo() {
  return (
    <div className="relative flex h-80 w-full max-w-lg items-center justify-center overflow-hidden rounded-xl border">
      <StripedPattern className="text-muted-foreground/40 [mask-image:radial-gradient(260px_circle_at_center,white,transparent)]" />
      <p className="bg-background relative rounded-md border px-3 py-1.5 text-sm font-medium">Drop files here</p>
    </div>
  )
}
