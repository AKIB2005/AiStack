/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { useRef } from "react"

import { Confetti, type ConfettiRef } from "@/registry/aistack/fx/confetti"

export default function ConfettiDemo() {
  const confettiRef = useRef<ConfettiRef>(null)

  return (
    <div className="bg-background relative flex h-[360px] w-full max-w-xl flex-col items-center justify-center overflow-hidden rounded-xl border">
      <span className="pointer-events-none bg-linear-to-b from-black to-gray-300/80 bg-clip-text text-center text-6xl leading-none font-semibold text-transparent dark:from-white dark:to-slate-900/10">
        You did it!
      </span>
      <p className="text-muted-foreground pointer-events-none mt-3 text-sm">Hover the card for more confetti</p>
      <Confetti
        ref={confettiRef}
        className="absolute top-0 left-0 z-0 size-full"
        onMouseEnter={() => {
          confettiRef.current?.fire({})
        }}
      />
    </div>
  )
}
