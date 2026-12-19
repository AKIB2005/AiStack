"use client";

import CrtScreen from "@/registry/aistack/anim/crt-screen";
import { scene } from "@/registry/aistack/anim/placeholder-images";

const src = scene(0);

export default function CrtScreenDemo() {
  return (
    <CrtScreen
      src={src}
      alt="Illustrated landscape on a cathode-ray tube"
      mask="aperture"
      scanline={0.5}
      curvature={0.12}
      glow={0.35}
      lineHeight={3}
      media="image"
      className="aspect-[4/5] w-[min(300px,85vw)] rounded-lg"
    />
  );
}
