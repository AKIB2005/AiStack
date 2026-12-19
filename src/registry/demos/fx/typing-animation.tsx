/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { TypingAnimation } from "@/registry/aistack/fx/typing-animation"

export default function TypingAnimationDemo() {
  return (
    <TypingAnimation
      className="text-3xl font-semibold"
      words={["Write the tests first.", "Refactor the auth flow.", "Ship it on Friday."]}
      loop
    />
  )
}
