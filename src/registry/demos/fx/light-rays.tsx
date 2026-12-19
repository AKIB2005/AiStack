/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { LightRays } from "@/registry/aistack/fx/light-rays"

export default function LightRaysDemo() {
  return (
    <div className="relative h-[360px] w-full max-w-xl overflow-hidden rounded-xl border">
      <div className="relative z-10 flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
        <span className="text-xs font-semibold tracking-[0.35em] text-slate-800/60 uppercase dark:text-slate-200/60">
          Ambient glow
        </span>
        <h1 className="text-foreground text-4xl font-bold">Light Rays</h1>
        <p className="max-w-sm text-sm text-slate-800/80 dark:text-slate-200/80">
          Drop it into any container and it fills the space with soft rays of light shining from above.
        </p>
      </div>
      <LightRays />
    </div>
  )
}
