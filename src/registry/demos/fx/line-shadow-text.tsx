/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { useTheme } from "next-themes"

import { LineShadowText } from "@/registry/aistack/fx/line-shadow-text"

export default function LineShadowTextDemo() {
  const { resolvedTheme } = useTheme()
  const shadowColor = resolvedTheme === "dark" ? "white" : "black"
  return (
    <h1 className="text-6xl leading-none font-semibold tracking-tighter text-balance md:text-7xl">
      Ship{" "}
      <LineShadowText className="italic" shadowColor={shadowColor}>
        Fast
      </LineShadowText>
    </h1>
  )
}
