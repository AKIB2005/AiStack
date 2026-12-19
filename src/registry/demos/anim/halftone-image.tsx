"use client";

import HalftoneImage from "@/registry/aistack/anim/halftone-image";
import { scene } from "@/registry/aistack/anim/placeholder-images";

const src = scene(0);

export default function HalftoneImageDemo() {
  return (
    <HalftoneImage
      src={src}
      alt="Illustrated landscape printed as a halftone dot screen"
      pattern="dots"
      size={7}
      contrast={1.2}
      className="aspect-[4/5] w-[min(300px,85vw)] rounded-lg"
    />
  );
}
