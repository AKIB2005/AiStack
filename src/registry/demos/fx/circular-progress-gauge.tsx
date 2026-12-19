/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { useEffect, useState } from "react"

import { AnimatedCircularProgressBar } from "@/registry/aistack/fx/circular-progress-gauge"

export default function CircularProgressGaugeDemo() {
  const [value, setValue] = useState(30)

  useEffect(() => {
    const interval = setInterval(() => setValue((prev) => (prev >= 100 ? 0 : prev + 10)), 1500)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex flex-col items-center gap-3">
      <AnimatedCircularProgressBar value={value} gaugePrimaryColor="rgb(79 70 229)" gaugeSecondaryColor="rgba(120, 120, 120, 0.15)" />
      <p className="text-muted-foreground text-sm">Storage used</p>
    </div>
  )
}
