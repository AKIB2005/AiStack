/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { ComicText } from "@/registry/aistack/fx/comic-text"

export default function ComicTextDemo() {
  return (
    <div className="text-center">
      <ComicText fontSize={4.5}>BOOM!</ComicText>
    </div>
  )
}
