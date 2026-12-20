"use client";

import ShaderRevealCircleTransition from "@/registry/aistack/smooth/shader-reveal-circle-transition";
import { photoSrc } from "@/registry/aistack/smooth/scene-art";
import { useEffect, useState } from "react";

const SCENES = [
  { alt: "Slow river", src: photoSrc("river") },
  { alt: "Terracotta rooftops", src: photoSrc("terracotta") },
  { alt: "Harbor at noon", src: photoSrc("harbor-shader-reveal-circle-transition") },
];

export default function ShaderRevealCircleTransitionDemo() {
  const [frame, setFrame] = useState(0);
  const scene = SCENES[frame % SCENES.length];

  useEffect(() => {
    const timer = window.setTimeout(() => setFrame((f) => (f === 0 ? 1 : f)), 700);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <ShaderRevealCircleTransition
        className="w-full overflow-hidden rounded-xl bg-muted"
        transitionKey={scene.src}
      >
        <div className="relative aspect-[16/10] w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt={scene.alt} className="absolute inset-0 size-full object-cover" src={scene.src} />
        </div>
      </ShaderRevealCircleTransition>
      <div className="flex items-center justify-between gap-2">
        <span className="text-muted-foreground text-xs">{scene.alt}</span>
        <div className="flex items-center gap-2">
          <button
            className="rounded-md border px-3 py-1.5 text-sm hover:bg-accent"
            onClick={() => setFrame((f) => f + 1)}
            type="button"
          >
            Next image
          </button>
        </div>
      </div>
    </div>
  );
}
