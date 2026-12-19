/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { ArrowUpRight } from "lucide-react"

import { SpinningText } from "@/registry/aistack/fx/circular-spinning-text"

export default function SpinningTextDemo() {
  return (
    <div className="relative flex size-40 items-center justify-center">
      <SpinningText duration={12} radius={6} className="text-xs font-medium uppercase tracking-widest">
        ship faster • build better • ship faster • build better •
      </SpinningText>
      <span className="bg-primary text-primary-foreground absolute flex size-12 items-center justify-center rounded-full">
        <ArrowUpRight className="size-5" />
      </span>
    </div>
  )
}
