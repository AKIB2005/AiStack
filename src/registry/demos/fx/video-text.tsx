/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { useEffect, useState } from "react"

import { VideoText } from "@/registry/aistack/fx/video-text"

// Records a short looping clip from a canvas animation, so the demo needs no
// hosted video file. In your app, pass the URL of any video instead.
function useGeneratedVideo(seconds = 4) {
  const [src, setSrc] = useState<string>()

  useEffect(() => {
    const canvas = document.createElement("canvas")
    canvas.width = 640
    canvas.height = 360
    const ctx = canvas.getContext("2d")
    if (!ctx || typeof MediaRecorder === "undefined" || !canvas.captureStream) return

    let cancelled = false
    let url: string | undefined
    const chunks: Blob[] = []
    const recorder = new MediaRecorder(canvas.captureStream(30))
    recorder.ondataavailable = (e) => chunks.push(e.data)
    recorder.onstop = () => {
      if (cancelled) return
      url = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType }))
      setSrc(url)
    }

    const start = performance.now()
    let frame = 0
    const draw = (now: number) => {
      const t = ((now - start) / 1000 / seconds) * Math.PI * 2
      const g = ctx.createLinearGradient(0, 0, 640, 360)
      g.addColorStop(0, "#0ea5e9")
      g.addColorStop(1, "#1e3a8a")
      ctx.fillStyle = g
      ctx.fillRect(0, 0, 640, 360)
      for (let i = 0; i < 5; i++) {
        ctx.beginPath()
        for (let x = 0; x <= 640; x += 8) {
          const y = 80 + i * 60 + Math.sin(x / 70 + t + i) * 22
          if (x === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.lineTo(640, 360)
        ctx.lineTo(0, 360)
        ctx.closePath()
        ctx.fillStyle = `rgba(255,255,255,${0.08 + i * 0.04})`
        ctx.fill()
      }
      frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
    recorder.start()
    const stop = setTimeout(() => recorder.stop(), seconds * 1000)

    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
      clearTimeout(stop)
      if (recorder.state !== "inactive") recorder.stop()
      if (url) URL.revokeObjectURL(url)
    }
  }, [seconds])

  return src
}

export default function VideoTextDemo() {
  const src = useGeneratedVideo()

  return (
    <div className="relative flex h-[200px] w-full max-w-xl items-center justify-center overflow-hidden">
      {src ? (
        <VideoText src={src} fontSize={14}>
          OCEAN
        </VideoText>
      ) : (
        <p className="bg-linear-to-br from-sky-400 to-blue-900 bg-clip-text text-8xl font-bold text-transparent">OCEAN</p>
      )}
    </div>
  )
}
