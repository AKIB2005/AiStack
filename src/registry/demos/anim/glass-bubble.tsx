"use client";

import GlassBubble from "@/registry/aistack/anim/glass-bubble";
import { scene } from "@/registry/aistack/anim/placeholder-images";

const src = scene(0);

export default function GlassBubbleDemo() {
  return (
    <GlassBubble
      src={src}
      alt="Illustrated hills under a glass bubble"
      className="aspect-[4/5] w-[min(300px,85vw)] rounded-lg"
    />
  );
}
