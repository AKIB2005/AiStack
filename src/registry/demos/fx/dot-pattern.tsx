/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { DotPattern } from "@/registry/aistack/fx/dot-pattern"

export default function DotPatternDemo() {
  return (
    <div className="bg-background relative flex h-[360px] w-full max-w-xl flex-col items-center justify-center overflow-hidden rounded-xl border">
      <DotPattern glow className="[mask-image:radial-gradient(280px_circle_at_center,white,transparent)]" />
      <p className="relative text-2xl font-semibold tracking-tight">Dot Pattern</p>
    </div>
  )
}
