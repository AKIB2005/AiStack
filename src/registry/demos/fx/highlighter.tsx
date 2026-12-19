/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { Highlighter } from "@/registry/aistack/fx/highlighter"

export default function HighlighterDemo() {
  return (
    <p className="max-w-md text-center text-lg leading-relaxed">
      Our new plan gives you{" "}
      <Highlighter action="underline" color="#FF9800">
        unlimited projects
      </Highlighter>{" "}
      and makes your team{" "}
      <Highlighter action="highlight" color="#87CEFA">
        twice as fast
      </Highlighter>{" "}
      at shipping.
    </p>
  )
}
