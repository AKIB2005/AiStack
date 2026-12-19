/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { RainbowButton } from "@/registry/aistack/fx/rainbow-button"

export default function RainbowButtonDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <RainbowButton>Get unlimited access</RainbowButton>
      <RainbowButton variant="outline">View pricing</RainbowButton>
    </div>
  )
}
