/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { ArrowRight } from "lucide-react"
import { useTheme } from "next-themes"

import { Floating3DParticles } from "@/registry/aistack/fx/floating-3d-particles"

export default function Floating3DParticlesDemo() {
  const { resolvedTheme } = useTheme()
  const color = resolvedTheme === "dark" ? "#ffffff" : "#000000"

  return (
    <div className="bg-background relative flex h-[360px] w-full max-w-xl items-center justify-center overflow-hidden rounded-xl border">
      <Floating3DParticles color={color} />
      <div className="relative z-10 flex flex-col items-center gap-4 px-6 text-center">
        <h2 className="text-3xl font-bold tracking-tight">Build something remarkable</h2>
        <p className="text-muted-foreground max-w-sm text-sm">
          A pseudo-3D particle field that drifts behind your content.
        </p>
        <button
          type="button"
          className="bg-foreground text-background inline-flex h-10 items-center gap-2 rounded-lg px-5 text-sm font-medium transition-opacity hover:opacity-90"
        >
          Get started
          <ArrowRight className="size-4" />
        </button>
      </div>
    </div>
  )
}
