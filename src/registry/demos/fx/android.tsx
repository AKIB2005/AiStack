/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { Android } from "@/registry/aistack/fx/android"

const screen = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="360" height="800" viewBox="0 0 360 800">
  <rect width="360" height="800" fill="#0f172a"/>
  <rect x="20" y="70" width="200" height="22" rx="8" fill="#f8fafc"/>
  <rect x="20" y="104" width="140" height="12" rx="6" fill="#64748b"/>
  <rect x="20" y="150" width="320" height="180" rx="24" fill="#22c55e"/>
  <text x="44" y="215" font-family="system-ui, sans-serif" font-size="18" fill="#052e16">Balance</text>
  <text x="44" y="270" font-family="system-ui, sans-serif" font-size="44" font-weight="700" fill="#052e16">$4,280</text>
  ${[0, 1, 2, 3].map((i) => `<rect x="20" y="${370 + i * 84}" width="320" height="68" rx="18" fill="#1e293b"/><circle cx="56" cy="${404 + i * 84}" r="18" fill="${["#6366f1", "#f97316", "#ec4899", "#14b8a6"][i]}"/><rect x="88" y="${394 + i * 84}" width="${140 - i * 15}" height="10" rx="5" fill="#e2e8f0"/><rect x="88" y="${410 + i * 84}" width="80" height="8" rx="4" fill="#64748b"/>`).join("")}
</svg>`)}`

export default function AndroidDemo() {
  return <Android src={screen} className="h-[360px] w-auto" />
}
