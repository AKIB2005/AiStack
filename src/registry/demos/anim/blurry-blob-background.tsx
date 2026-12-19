"use client";

import BlurryBlob from "@/registry/aistack/anim/blurry-blob-background";

export default function BlurryBlobBackgroundDemo() {
  return (
    <BlurryBlob
      className="rounded-xl opacity-45"
      firstBlobColor="bg-purple-400"
      secondBlobColor="bg-blue-400"
    />
  );
}
