"use client";

import ZoomImage from "@/registry/aistack/anim/zoom-image";
import { scene } from "@/registry/aistack/anim/placeholder-images";

export default function ZoomImageDemo() {
  return <ZoomImage src={scene(0)} alt="Illustrated landscape" zoom="zoomIn" />;
}
