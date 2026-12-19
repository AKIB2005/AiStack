/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { useTheme } from "next-themes"

import { AnimatedThemeToggler } from "@/registry/aistack/fx/animated-theme-toggler"

export default function AnimatedThemeTogglerDemo() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <div className="flex flex-col items-center gap-3 p-6">
      <AnimatedThemeToggler
        className="rounded-full border p-3"
        theme={resolvedTheme === "dark" ? "dark" : "light"}
        onThemeChange={setTheme}
      />
      <p className="text-muted-foreground text-sm">Click to switch theme</p>
    </div>
  )
}
