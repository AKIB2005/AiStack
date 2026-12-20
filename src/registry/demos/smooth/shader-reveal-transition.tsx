"use client";

import ShaderRevealTransition, { type ShaderRevealVariant } from "@/registry/aistack/smooth/shader-reveal-transition";
import { photoSrc } from "@/registry/aistack/smooth/scene-art";
import { useEffect, useState } from "react";

const SCENES = [
  { alt: "Dunes at dusk", src: photoSrc("dunes") },
  { alt: "Spring meadow", src: photoSrc("meadow") },
  { alt: "Harbor at noon", src: photoSrc("harbor-shader-reveal-transition") },
];

const VARIANTS: ShaderRevealVariant[] = ["noise", "zoom", "circle", "wipe", "luma", "planetary", "stripes", "push"];

export default function ShaderRevealTransitionDemo() {
  const [frame, setFrame] = useState(0);
  const [variant, setVariant] = useState<ShaderRevealVariant>("noise");
  const scene = SCENES[frame % SCENES.length];

  useEffect(() => {
    const timer = window.setTimeout(() => setFrame((f) => (f === 0 ? 1 : f)), 700);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <ShaderRevealTransition
        className="w-full overflow-hidden rounded-xl bg-muted"
        transitionKey={scene.src}
        variant={variant}
      >
        <div className="relative aspect-[16/10] w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt={scene.alt} className="absolute inset-0 size-full object-cover" src={scene.src} />
        </div>
      </ShaderRevealTransition>
      <div className="flex items-center justify-between gap-2">
        <span className="text-muted-foreground text-xs">{scene.alt}</span>
        <div className="flex items-center gap-2">
          <select
            aria-label="Effect"
            className="rounded-md border bg-background px-2 py-1.5 text-sm capitalize"
            onChange={(e) => setVariant(e.currentTarget.value as ShaderRevealVariant)}
            value={variant}
          >
            {VARIANTS.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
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
