/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { useTheme } from "next-themes"

import { Particles } from "@/registry/aistack/fx/particles"

export default function ParticlesDemo() {
  const { resolvedTheme } = useTheme()
  const color = resolvedTheme === "dark" ? "#ffffff" : "#000000"

  return (
    <div className="bg-background relative flex h-[360px] w-full max-w-xl flex-col items-center justify-center overflow-hidden rounded-xl border">
      <span className="pointer-events-none z-10 text-center text-6xl leading-none font-semibold">Particles</span>
      <Particles className="absolute inset-0 z-0" quantity={100} ease={80} color={color} refresh />
    </div>
  )
}
