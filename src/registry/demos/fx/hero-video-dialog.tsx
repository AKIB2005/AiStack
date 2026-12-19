/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { HeroVideoDialog } from "@/registry/aistack/fx/hero-video-dialog"

// Inline thumbnail and an inline "video" page so the demo loads nothing
// external. In your app, pass a video embed URL and a real thumbnail.
const thumbnail = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1e1b4b"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs>
  <rect width="1280" height="720" fill="url(#g)"/>
  <rect x="120" y="120" width="1040" height="480" rx="28" fill="#ffffff14" stroke="#ffffff33"/>
  <rect x="180" y="190" width="380" height="36" rx="10" fill="#ffffffcc"/>
  <rect x="180" y="250" width="520" height="18" rx="8" fill="#ffffff66"/>
  <rect x="180" y="284" width="460" height="18" rx="8" fill="#ffffff66"/>
  <rect x="180" y="350" width="180" height="52" rx="14" fill="#a78bfa"/>
  <rect x="760" y="190" width="340" height="340" rx="24" fill="#ffffff1f"/>
</svg>`)}`

const video = `data:text/html;charset=utf-8,${encodeURIComponent(`
<!doctype html><html><body style="margin:0;height:100vh;display:grid;place-items:center;font-family:system-ui,sans-serif;color:#fff;background:linear-gradient(120deg,#1e1b4b,#7c3aed,#db2777);background-size:300% 300%;animation:m 6s ease infinite">
<p style="font-size:24px">Your product video plays here</p>
<style>@keyframes m{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}</style>
</body></html>`)}`

export default function HeroVideoDialogDemo() {
  return (
    <div className="w-full max-w-lg">
      <HeroVideoDialog animationStyle="from-center" videoSrc={video} thumbnailSrc={thumbnail} thumbnailAlt="Product tour" />
    </div>
  )
}
