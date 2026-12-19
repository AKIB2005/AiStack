"use client";

import DitherImage from "@/registry/aistack/anim/dither-image";
import { scene } from "@/registry/aistack/anim/placeholder-images";

const src = scene(0);

export default function DitherImageDemo() {
  return (
    <DitherImage
      src={src}
      alt="Illustrated landscape as a one-bit ordered dither"
      matrix={4}
      size={3}
      contrast={1.15}
      className="aspect-[4/5] w-[min(300px,85vw)] rounded-lg"
    />
  );
}
