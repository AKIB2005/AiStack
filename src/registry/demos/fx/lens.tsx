/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Lens } from "@/registry/aistack/fx/lens"

// A detailed scene drawn as an SVG data URI, so the demo needs no image file.
const scene = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="500" height="280" viewBox="0 0 500 280">
  <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f172a"/><stop offset="1" stop-color="#4c1d95"/></linearGradient></defs>
  <rect width="500" height="280" fill="url(#s)"/>
  ${Array.from({ length: 60 }, (_, i) => `<circle cx="${(i * 83) % 500}" cy="${(i * 37) % 150}" r="${(i % 3) * 0.6 + 0.6}" fill="#fff" opacity="${0.4 + (i % 5) / 10}"/>`).join("")}
  <path d="M0 220 L90 140 L150 190 L240 110 L330 200 L410 150 L500 210 L500 280 L0 280 Z" fill="#1e1b4b"/>
  <path d="M220 240 L250 200 L280 240 Z" fill="#f97316"/>
  <circle cx="250" cy="246" r="5" fill="#fde68a"/>
</svg>`)}`

export default function LensDemo() {
  return (
    <Card className="relative max-w-sm shadow-none">
      <CardHeader>
        <Lens zoomFactor={2} lensSize={140} isStatic={false} ariaLabel="Zoom area">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={scene} alt="Night camp under the stars" width={500} height={280} />
        </Lens>
      </CardHeader>
      <CardContent>
        <CardTitle className="text-xl">Your next camp</CardTitle>
        <CardDescription>Hover the picture to look closer at the night sky.</CardDescription>
      </CardContent>
      <CardFooter className="space-x-3">
        <Button>Book a spot</Button>
        <Button variant="secondary">Later</Button>
      </CardFooter>
    </Card>
  )
}
