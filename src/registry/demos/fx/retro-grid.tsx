/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { RetroGrid } from "@/registry/aistack/fx/retro-grid"

export default function RetroGridDemo() {
  return (
    <div className="bg-background relative flex h-[360px] w-full max-w-xl flex-col items-center justify-center overflow-hidden rounded-xl border">
      <span className="pointer-events-none z-10 bg-linear-to-b from-[#ffd319] via-[#ff2975] to-[#8c1eff] bg-clip-text text-center text-6xl leading-none font-bold tracking-tighter text-transparent">
        Retro Grid
      </span>
      <RetroGrid />
    </div>
  )
}
