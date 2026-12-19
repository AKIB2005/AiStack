"use client";

import AsciiImage from "@/registry/aistack/anim/ascii-image";
import { scene } from "@/registry/aistack/anim/placeholder-images";

const src = scene(0);

const subject = "Illustrated landscape";

export default function AsciiImageDemo() {
  return (
    <AsciiImage
      src={src}
      alt={`${subject}, drawn in text characters`}
      charset="ascii"
      size={12}
      color="ink"
      className="aspect-[4/5] w-[min(300px,85vw)] rounded-lg"
    />
  );
}
