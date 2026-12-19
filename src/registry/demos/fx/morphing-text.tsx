/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { MorphingText } from "@/registry/aistack/fx/morphing-text"

const texts = ["Design", "Build", "Test", "Ship", "Repeat"]

export default function MorphingTextDemo() {
  return <MorphingText texts={texts} />
}
