/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { PixelImage } from "@/registry/aistack/fx/pixel-image"

// Abstract mountain scene as an inline SVG, so the demo needs no image file.
const art = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f97316"/><stop offset="0.55" stop-color="#ec4899"/><stop offset="1" stop-color="#6366f1"/></linearGradient>
  </defs>
  <rect width="600" height="600" fill="url(#sky)"/>
  <circle cx="420" cy="210" r="80" fill="#fde68a"/>
  <path d="M0 420 L140 260 L240 360 L360 220 L600 440 L600 600 L0 600 Z" fill="#312e81"/>
  <path d="M0 480 L180 360 L320 470 L460 380 L600 500 L600 600 L0 600 Z" fill="#1e1b4b"/>
</svg>`)}`

export default function PixelImageDemo() {
  return <PixelImage src={art} customGrid={{ rows: 6, cols: 6 }} grayscaleAnimation />
}
