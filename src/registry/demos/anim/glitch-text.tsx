"use client";

import GlitchText from "@/registry/aistack/anim/glitch-text";

export default function GlitchTextDemo() {
  return (
    <div className="flex w-full items-center justify-center bg-[#030380] px-12 py-16 text-center">
      <GlitchText className="font-(family-name:--font-mono) text-8xl font-bold tracking-tight text-white">
        404
      </GlitchText>
    </div>
  );
}
