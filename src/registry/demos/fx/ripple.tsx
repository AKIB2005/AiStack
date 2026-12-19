/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { Ripple } from "@/registry/aistack/fx/ripple"

export default function RippleDemo() {
  return (
    <div className="bg-background relative flex h-[360px] w-full max-w-xl flex-col items-center justify-center overflow-hidden rounded-xl border">
      <p className="z-10 text-center text-4xl font-medium tracking-tighter">Ripple</p>
      <Ripple />
    </div>
  )
}
