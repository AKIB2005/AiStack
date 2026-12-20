"use client";

import ImageMetadataPreview from "@/registry/aistack/smooth/image-metadata-preview";
import { photoSrc } from "@/registry/aistack/smooth/scene-art";

export default function ImageMetadataPreviewDemo() {
  return (
    <div className="flex min-h-[380px] items-center justify-center">
      <ImageMetadataPreview
        alt="A canyon river in warm late light"
        description="A sandstone canyon and a blue-green river in warm late light."
        filename="canyon-river.webp"
        imageSrc={photoSrc("canyon-river")}
        metadata={{
          by: "Studio North",
          created: "2025-09-27",
          source: "Commissioned shoot",
          updated: "2025-10-02",
        }}
      />
    </div>
  );
}
