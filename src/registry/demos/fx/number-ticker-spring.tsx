/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { NumberTicker } from "@/registry/aistack/fx/number-ticker-spring"

export default function NumberTickerDemo() {
  return (
    <div className="flex items-end gap-10">
      <div className="text-center">
        <NumberTicker value={12840} className="text-5xl font-semibold tracking-tighter" />
        <p className="text-muted-foreground text-sm">Active users</p>
      </div>
      <div className="text-center">
        <NumberTicker value={99.95} decimalPlaces={2} className="text-5xl font-semibold tracking-tighter" />
        <p className="text-muted-foreground text-sm">Uptime %</p>
      </div>
    </div>
  )
}
