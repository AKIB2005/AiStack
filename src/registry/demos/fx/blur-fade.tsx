/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { BlurFade } from "@/registry/aistack/fx/blur-fade"

const palettes = [
  ["#f97316", "#ec4899"],
  ["#22c55e", "#0ea5e9"],
  ["#6366f1", "#a855f7"],
  ["#facc15", "#f97316"],
  ["#14b8a6", "#6366f1"],
  ["#ec4899", "#8b5cf6"],
]

// Gradient tiles as SVG data URIs, so the demo needs no image files.
const images = palettes.map(([a, b], i) => {
  const h = i % 2 === 0 ? 120 : 160
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="200" height="${h}" fill="url(#g)"/></svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
})

export default function BlurFadeDemo() {
  return (
    <section className="w-full max-w-md">
      <div className="columns-3 gap-3">
        {images.map((src, idx) => (
          <BlurFade key={src} delay={0.25 + idx * 0.05} inView>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="mb-3 size-full rounded-lg object-contain" src={src} alt={`Gradient tile ${idx + 1}`} />
          </BlurFade>
        ))}
      </div>
    </section>
  )
}
