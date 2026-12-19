/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { PulsatingButton } from "@/registry/aistack/fx/pulsating-button"

export default function PulsatingButtonDemo() {
  return (
    <div className="flex flex-col items-center gap-8">
      <PulsatingButton>Join the beta</PulsatingButton>
      <PulsatingButton variant="ripple" pulseColor="#22c55e">
        Go live
      </PulsatingButton>
    </div>
  )
}
