/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { Backlight } from "@/registry/aistack/fx/backlight"

export default function BacklightDemo() {
  return (
    <Backlight blur={14}>
      <svg className="h-40 w-64" viewBox="0 0 256 160" fill="none">
        <defs>
          <linearGradient id="backlight-demo-a" x1="0" y1="0" x2="256" y2="160" gradientUnits="userSpaceOnUse">
            <stop stopColor="#f97316" />
            <stop offset="0.5" stopColor="#ec4899" />
            <stop offset="1" stopColor="#6366f1" />
          </linearGradient>
        </defs>
        <rect width="256" height="160" rx="24" fill="url(#backlight-demo-a)" />
        <circle cx="70" cy="80" r="34" fill="white" fillOpacity="0.9" />
        <path d="M62 64 L88 80 L62 96 Z" fill="#ec4899" />
        <rect x="124" y="58" width="96" height="12" rx="6" fill="white" fillOpacity="0.9" />
        <rect x="124" y="80" width="72" height="10" rx="5" fill="white" fillOpacity="0.6" />
        <rect x="124" y="98" width="84" height="10" rx="5" fill="white" fillOpacity="0.6" />
      </svg>
    </Backlight>
  )
}
