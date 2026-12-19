/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { Iphone } from "@/registry/aistack/fx/iphone"

const screen = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="390" height="844" viewBox="0 0 390 844">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6366f1"/><stop offset="1" stop-color="#ec4899"/></linearGradient></defs>
  <rect width="390" height="844" fill="url(#g)"/>
  <text x="195" y="230" font-family="system-ui, sans-serif" font-size="72" font-weight="300" fill="#fff" text-anchor="middle">9:41</text>
  <text x="195" y="270" font-family="system-ui, sans-serif" font-size="18" fill="#ffffffcc" text-anchor="middle">Friday, 12 June</text>
  ${[0, 1].map((i) => `<rect x="24" y="${520 + i * 96}" width="342" height="80" rx="22" fill="#ffffff33"/><rect x="44" y="${540 + i * 96}" width="40" height="40" rx="10" fill="#ffffffaa"/><rect x="100" y="${546 + i * 96}" width="${180 - i * 40}" height="12" rx="6" fill="#ffffffdd"/><rect x="100" y="${566 + i * 96}" width="${220 - i * 60}" height="10" rx="5" fill="#ffffff99"/>`).join("")}
</svg>`)}`

export default function IphoneDemo() {
  return (
    <div className="w-44">
      <Iphone src={screen} />
    </div>
  )
}
