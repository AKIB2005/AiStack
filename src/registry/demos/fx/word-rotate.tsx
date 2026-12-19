/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { WordRotate } from "@/registry/aistack/fx/word-rotate"

export default function WordRotateDemo() {
  return (
    <h2 className="flex items-center gap-3 text-4xl font-bold">
      Built for
      <WordRotate className="text-primary" words={["founders", "designers", "engineers", "agents"]} />
    </h2>
  )
}
