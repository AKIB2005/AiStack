/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"
import { WarpBackground } from "@/registry/aistack/fx/warp-background"

export default function WarpBackgroundDemo() {
  return (
    <WarpBackground>
      <Card className="w-72">
        <CardContent className="flex flex-col gap-2 p-4">
          <CardTitle>Deploy finished in 14s</CardTitle>
          <CardDescription>
            Your preview is live. Share the link with your team or promote it to production.
          </CardDescription>
        </CardContent>
      </Card>
    </WarpBackground>
  )
}
