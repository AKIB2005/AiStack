/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { NeonGradientCard } from "@/registry/aistack/fx/neon-gradient-card"

export default function NeonGradientCardDemo() {
  return (
    <NeonGradientCard className="max-w-sm items-center justify-center text-center">
      <p className="text-muted-foreground text-xs font-medium uppercase tracking-widest">Pro plan</p>
      <p className="mt-2 bg-linear-to-br from-[#ff2975] from-35% to-[#00FFF1] bg-clip-text text-5xl font-bold tracking-tighter text-transparent">
        $24/mo
      </p>
      <p className="text-muted-foreground mt-3 text-sm">Unlimited projects, priority support and early access.</p>
    </NeonGradientCard>
  )
}
