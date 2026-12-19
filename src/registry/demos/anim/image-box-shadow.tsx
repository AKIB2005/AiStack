"use client";

import ImageBoxShadow from "@/registry/aistack/anim/image-box-shadow";
import { scene } from "@/registry/aistack/anim/placeholder-images";

export default function ImageBoxShadowDemo() {
  return (
    <ImageBoxShadow
      src={scene(0)}
      alt="Illustrated landscape"
      shadowSize="hover:shadow-lg"
      shadowColor="hover:shadow-green-400"
    />
  );
}
