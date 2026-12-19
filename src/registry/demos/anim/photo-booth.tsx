"use client";

import PhotoBooth from "@/registry/aistack/anim/photo-booth";
import { scene } from "@/registry/aistack/anim/placeholder-images";

export default function PhotoBoothDemo() {
  return (
    <PhotoBooth
      collections={[scene(0), scene(1), scene(2), scene(3)]}
      className="scale-1.3"
    />
  );
}
