"use client";

import ShatteredGlass from "@/registry/aistack/anim/shattered-glass";
import { scene } from "@/registry/aistack/anim/placeholder-images";

const src = scene(0);

export default function ShatteredGlassDemo() {
  return (
    <ShatteredGlass
      src={src}
      alt="Illustrated hills behind broken glass"
      pointer
      className="aspect-[4/5] w-[min(300px,85vw)] rounded-lg"
    />
  );
}
