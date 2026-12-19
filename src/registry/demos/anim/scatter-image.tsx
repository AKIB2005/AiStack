"use client";

import ScatterImage from "@/registry/aistack/anim/scatter-image";
import { scene } from "@/registry/aistack/anim/placeholder-images";

const src = scene(0);

export default function ScatterImageDemo() {
  return (
    <ScatterImage
      src={src}
      alt="Illustrated landscape built from small squares"
      gap={4}
      radius={80}
      force={1}
      spring={0.08}
      shape="square"
      className="aspect-[4/5] w-[min(300px,85vw)] rounded-lg"
    />
  );
}
