"use client";

import SkewImage from "@/registry/aistack/anim/skew-image";
import { scene } from "@/registry/aistack/anim/placeholder-images";

export default function SkewImageDemo() {
  return <SkewImage src={scene(0)} alt="Illustrated landscape" />;
}
