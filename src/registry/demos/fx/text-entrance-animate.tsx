/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { TextAnimate } from "@/registry/aistack/fx/text-entrance-animate"

export default function TextAnimateDemo() {
  return (
    <div className="flex max-w-md flex-col gap-3 text-center">
      <TextAnimate animation="blurInUp" by="character" once className="text-4xl font-bold">
        Build with motion
      </TextAnimate>
      <TextAnimate animation="slideUp" by="word" delay={0.6} once className="text-muted-foreground">
        Animate by character, word or line with one prop.
      </TextAnimate>
    </div>
  )
}
