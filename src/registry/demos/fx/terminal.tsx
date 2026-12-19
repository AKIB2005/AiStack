/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { AnimatedSpan, Terminal, TypingAnimation } from "@/registry/aistack/fx/terminal"

export default function TerminalDemo() {
  return (
    <Terminal className="max-h-[360px]">
      <TypingAnimation>&gt; npx shadcn@latest add terminal</TypingAnimation>
      <AnimatedSpan className="text-green-500">✔ Checking registry.</AnimatedSpan>
      <AnimatedSpan className="text-green-500">✔ Resolving dependencies.</AnimatedSpan>
      <AnimatedSpan className="text-green-500">✔ Installing motion.</AnimatedSpan>
      <AnimatedSpan className="text-green-500">✔ Writing components/ui/terminal.tsx</AnimatedSpan>
      <AnimatedSpan className="text-blue-500">
        <span>ℹ Updated 1 file:</span>
        <span className="pl-2">- app/globals.css</span>
      </AnimatedSpan>
      <TypingAnimation className="text-muted-foreground">Done. Import it and start typing.</TypingAnimation>
    </Terminal>
  )
}
