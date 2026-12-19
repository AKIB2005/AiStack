"use client";

import MaskText from "@/registry/aistack/anim/cursor-mask-text";

export default function CursorMaskTextDemo() {
  return (
    <MaskText
      className="h-80"
      revealText="I find joy in PHP."
      originalText={<p>I am a Javascript developer.</p>}
    />
  );
}
