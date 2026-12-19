/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { Globe } from "@/registry/aistack/fx/dotted-globe"

export default function GlobeDemo() {
  return (
    <div className="bg-background relative flex h-[380px] w-full max-w-lg items-start justify-center overflow-hidden rounded-xl border pt-8">
      <span className="pointer-events-none bg-linear-to-b from-black to-gray-300/80 bg-clip-text text-center text-6xl leading-none font-semibold text-transparent dark:from-white dark:to-slate-900/10">
        Global edge
      </span>
      <Globe className="top-24" />
      <div className="pointer-events-none absolute inset-0 h-full bg-[radial-gradient(circle_at_50%_200%,rgba(0,0,0,0.2),rgba(255,255,255,0))]" />
    </div>
  )
}
