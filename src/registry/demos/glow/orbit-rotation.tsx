"use client";

import { Sparkle } from "@phosphor-icons/react";

import { OrbitRotation } from "@/registry/aistack/glow/orbit-rotation";

export default function OrbitRotationDemo() {
  return (
    <div className="bg-background relative flex h-[380px] w-full items-center justify-center overflow-hidden rounded-lg border p-6">
      <OrbitRotation
        orbitCount={3}
        orbitGap={6}
        size="sm"
        centerIcon={{ Icon: Sparkle, name: "AiStack" }}
      />
    </div>
  );
}
