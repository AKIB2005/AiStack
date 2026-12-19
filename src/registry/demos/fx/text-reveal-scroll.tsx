/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { TextReveal } from "@/registry/aistack/fx/text-reveal-scroll"

export default function TextRevealDemo() {
  return (
    <div className="w-full">
      <TextReveal>Scroll down and every word of this sentence lights up as you read it.</TextReveal>
    </div>
  )
}
