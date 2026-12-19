/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { NoiseTexture } from "@/registry/aistack/fx/noise-texture"

export default function NoiseTextureDemo() {
  return (
    <div className="relative flex h-[360px] w-full max-w-xl flex-col items-center justify-center overflow-hidden rounded-xl border bg-linear-to-br from-violet-500 via-fuchsia-500 to-orange-400">
      <NoiseTexture className="absolute inset-0" />
      <p className="relative text-4xl font-semibold tracking-tight text-white">Film grain</p>
    </div>
  )
}
