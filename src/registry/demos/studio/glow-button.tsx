"use client";

import GlowButton from "@/registry/aistack/studio/glow-button";

export default function GlowButtonDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6 p-8">
      <GlowButton href="#" text="Get started" />
      <GlowButton
        href="#"
        text="Book a demo"
        glowColor="#a5b4fc"
        backgroundColor="#1f2937"
        textColor="white"
      />
    </div>
  );
}
