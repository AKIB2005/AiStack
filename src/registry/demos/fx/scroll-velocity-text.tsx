/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { ScrollVelocityContainer, ScrollVelocityRow } from "@/registry/aistack/fx/scroll-velocity-text"

export default function ScrollVelocityDemo() {
  return (
    <div className="relative flex w-full max-w-xl flex-col items-center justify-center overflow-hidden">
      <ScrollVelocityContainer className="text-4xl font-bold tracking-[-0.02em] md:text-6xl">
        <ScrollVelocityRow baseVelocity={20} direction={1}>
          Design · Build · Ship ·
        </ScrollVelocityRow>
        <ScrollVelocityRow baseVelocity={20} direction={-1}>
          Learn · Iterate · Grow ·
        </ScrollVelocityRow>
      </ScrollVelocityContainer>
      <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r" />
      <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l" />
    </div>
  )
}
