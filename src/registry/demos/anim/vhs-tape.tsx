"use client";

import VhsTape from "@/registry/aistack/anim/vhs-tape";
import { scene } from "@/registry/aistack/anim/placeholder-images";

const src = scene(0);

export default function VhsTapeDemo() {
  return (
    <VhsTape
      src={src}
      alt="Illustrated landscape played back from tape"
      wear={0.5}
      bleed={6}
      tracking={0.4}
      media="image"
      className="aspect-[4/3] w-[min(480px,90vw)] rounded-lg"
    />
  );
}
