/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { Safari } from "@/registry/aistack/fx/browser-mockup"

// A tiny dashboard drawn as an SVG data URI, so the demo needs no image files.
const screenshot = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="700" viewBox="0 0 1200 700">
  <rect width="1200" height="700" fill="#f8fafc"/>
  <rect width="220" height="700" fill="#0f172a"/>
  <rect x="32" y="40" width="120" height="20" rx="6" fill="#6366f1"/>
  ${[0, 1, 2, 3, 4].map((i) => `<rect x="32" y="${110 + i * 48}" width="${150 - i * 12}" height="14" rx="5" fill="#334155"/>`).join("")}
  <rect x="270" y="40" width="300" height="28" rx="8" fill="#0f172a"/>
  ${[0, 1, 2].map((i) => `<rect x="${270 + i * 300}" y="110" width="270" height="130" rx="16" fill="#ffffff" stroke="#e2e8f0"/><rect x="${294 + i * 300}" y="134" width="90" height="14" rx="5" fill="#94a3b8"/><rect x="${294 + i * 300}" y="170" width="140" height="34" rx="8" fill="${["#6366f1", "#22c55e", "#f97316"][i]}"/>`).join("")}
  <rect x="270" y="280" width="870" height="370" rx="16" fill="#ffffff" stroke="#e2e8f0"/>
  <polyline points="310,600 420,520 530,560 640,450 750,480 860,380 970,420 1100,330" fill="none" stroke="#6366f1" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`)}`

export default function BrowserMockupDemo() {
  return (
    <div className="w-full max-w-xl">
      <Safari url="app.example.com" imageSrc={screenshot} />
    </div>
  )
}
