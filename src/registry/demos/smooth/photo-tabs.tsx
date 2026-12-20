"use client";

import Phototab, { type PhototabTab } from "@/registry/aistack/smooth/photo-tabs";
import { photoSrc } from "@/registry/aistack/smooth/scene-art";
import { Mountain, TreePine, Waves } from "lucide-react";

const tabs: PhototabTab[] = [
  { icon: <Mountain />, image: photoSrc("peaks"), name: "Mountains" },
  { icon: <Waves />, image: photoSrc("shore"), name: "Ocean" },
  { icon: <TreePine />, image: photoSrc("woods"), name: "Forest" },
];

export default function PhotoTabsDemo() {
  return (
    <div className="mx-auto w-full max-w-md">
      <Phototab height={300} tabs={tabs} />
    </div>
  );
}
