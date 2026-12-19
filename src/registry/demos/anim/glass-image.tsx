"use client";

import GlassImage from "@/registry/aistack/anim/glass-image";
import { scene } from "@/registry/aistack/anim/placeholder-images";

const src = scene(0);

export default function GlassImageDemo() {
  return (
    <GlassImage
      src={src}
      alt="Illustrated hills seen through reeded glass"
      pattern="reeds"
      className="aspect-[4/5] w-[min(300px,85vw)] rounded-lg"
    />
  );
}
