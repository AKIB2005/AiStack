/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { AvatarCircles } from "@/registry/aistack/fx/avatar-circles"

// Initials avatars as SVG data URIs, so the demo loads no remote images.
const people = [
  ["AK", "#6366f1"],
  ["MR", "#ec4899"],
  ["JS", "#22c55e"],
  ["LT", "#f97316"],
  ["NB", "#0ea5e9"],
]

const avatars = people.map(([initials, color]) => ({
  imageUrl: `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="${color}"/><text x="40" y="50" font-family="system-ui, sans-serif" font-size="28" font-weight="600" fill="#fff" text-anchor="middle">${initials}</text></svg>`
  )}`,
  profileUrl: "#",
}))

export default function AvatarCirclesDemo() {
  return (
    <div className="flex flex-col items-center gap-3">
      <AvatarCircles numPeople={99} avatarUrls={avatars} />
      <p className="text-muted-foreground text-sm">Trusted by 104 builders this week</p>
    </div>
  )
}
