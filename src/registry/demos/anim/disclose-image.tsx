"use client";

import DiscloseImage from "@/registry/aistack/anim/disclose-image";
import { scene } from "@/registry/aistack/anim/placeholder-images";

export default function DiscloseImageDemo() {
  return (
    <DiscloseImage
      src={scene(0)}
      alt="Illustrated landscape"
      doorClassName="bg-yellow-200"
      vertical={false}
    />
  );
}
