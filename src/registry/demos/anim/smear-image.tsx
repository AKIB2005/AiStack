"use client";

import SmearImage from "@/registry/aistack/anim/smear-image";
import { scene } from "@/registry/aistack/anim/placeholder-images";

const src = scene(0);

export default function SmearImageDemo() {
  return (
    <SmearImage
      src={src}
      alt="Illustrated landscape dragged into horizontal streaks"
      preset="drift"
      className="aspect-[4/5] w-[min(300px,85vw)] rounded-lg"
    />
  );
}
