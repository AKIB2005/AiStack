/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { SweepTextReveal } from "@/registry/aistack/fx/sweep-text-reveal"

export default function SweepTextRevealDemo() {
  return (
    <div className="flex min-h-64 items-center justify-center p-8">
      <SweepTextReveal
        className="text-5xl font-bold tracking-tight"
        text="Northwind"
        colors={["#A97CF8", "#F38CB8", "#FDCC92"]}
      />
    </div>
  )
}
