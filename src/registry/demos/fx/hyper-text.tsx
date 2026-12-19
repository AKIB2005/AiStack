/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { HyperText } from "@/registry/aistack/fx/hyper-text"

export default function HyperTextDemo() {
  return (
    <div className="flex flex-col items-center gap-2">
      <HyperText className="text-4xl font-bold">Deploying agent</HyperText>
      <p className="text-muted-foreground text-sm">Hover the heading to scramble it again</p>
    </div>
  )
}
