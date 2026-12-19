/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { Button } from "@/components/ui/button"
import { CoolMode } from "@/registry/aistack/fx/cool-mode"

export default function CoolModeDemo() {
  return (
    <CoolMode>
      <Button>Click me, then hold</Button>
    </CoolMode>
  )
}
