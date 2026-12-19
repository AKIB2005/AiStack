/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { useSyncExternalStore } from "react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import { CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { CursorGlowCard } from "@/registry/aistack/fx/cursor-glow-card"

const emptySubscribe = () => () => {}

export default function CursorGlowCardDemo() {
  const { resolvedTheme } = useTheme()
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )

  return (
    <div className="w-full max-w-sm">
      <CursorGlowCard gradientColor={mounted && resolvedTheme === "dark" ? "#262626" : "#D9D9D955"} className="p-0">
        <CardHeader className="border-border border-b p-4 [.border-b]:pb-4">
          <CardTitle>Team plan</CardTitle>
          <CardDescription>Everything your team needs to ship together.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 p-4 text-sm">
          <p className="text-3xl font-semibold tracking-tight">
            $29<span className="text-muted-foreground text-sm font-normal">/seat/mo</span>
          </p>
          <ul className="text-muted-foreground space-y-1">
            <li>Unlimited projects</li>
            <li>Shared agent runs</li>
            <li>Priority support</li>
          </ul>
        </CardContent>
        <CardFooter className="border-border border-t p-4 [.border-t]:pt-4">
          <Button type="button" className="w-full">
            Start free trial
          </Button>
        </CardFooter>
      </CursorGlowCard>
    </div>
  )
}
