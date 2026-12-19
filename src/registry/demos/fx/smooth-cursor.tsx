/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { SmoothCursor } from "@/registry/aistack/fx/smooth-cursor"

export default function SmoothCursorDemo() {
  return (
    <div className="text-center">
      <p className="hidden font-medium md:block">Move your mouse around</p>
      <p className="text-muted-foreground block text-sm md:hidden">The smooth cursor is off on touch devices</p>
      <SmoothCursor />
    </div>
  )
}
