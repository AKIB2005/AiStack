/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { Dither } from "@/registry/aistack/fx/dither"

export default function DitherDemo() {
  return (
    <section className="bg-background relative isolate flex h-[360px] w-full max-w-xl flex-col items-center justify-center gap-4 overflow-hidden rounded-xl border px-4 pb-20 text-center select-none">
      <Dither
        pattern="horizon"
        colors={["var(--dither-low)", "var(--dither-mid)", "var(--dither-high)"]}
        className="-z-10 [--dither-high:#4c1d95] [--dither-low:#c4b5fd] [--dither-mid:#7c3aed] dark:[--dither-high:#ede9fe] dark:[--dither-low:#2e1065] dark:[--dither-mid:#8b5cf6]"
      />
      <h1 className="max-w-md text-3xl font-semibold tracking-tighter text-balance sm:text-4xl">
        Light, rendered one dot at a time
      </h1>
      <p className="text-muted-foreground max-w-sm text-sm text-balance">
        An ordered dither that follows your theme and your brand colors.
      </p>
    </section>
  )
}
