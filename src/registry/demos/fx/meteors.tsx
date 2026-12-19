/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { Meteors } from "@/registry/aistack/fx/meteors"

export default function MeteorsDemo() {
  return (
    <div className="relative flex h-[360px] w-full max-w-xl flex-col items-center justify-center overflow-hidden rounded-xl border">
      <Meteors number={30} />
      <span className="pointer-events-none bg-linear-to-b from-black to-gray-300/80 bg-clip-text text-center text-7xl leading-none font-semibold text-transparent dark:from-white dark:to-slate-900/10">
        Launch day
      </span>
    </div>
  )
}
