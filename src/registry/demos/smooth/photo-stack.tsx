"use client";

import PhotoStack, { type PhotoStackPhoto } from "@/registry/aistack/smooth/photo-stack";
import { photoSrc } from "@/registry/aistack/smooth/scene-art";

const photos: PhotoStackPhoto[] = [
  { alt: "Coastline at dusk", id: "coast", name: "Big Sur", role: "June 2024", src: photoSrc("bigsur") },
  { alt: "Mountain lake", id: "lake", name: "Lake Bled", role: "August 2024", src: photoSrc("bled") },
  { alt: "Desert road", id: "desert", name: "Route 66", role: "October 2024", src: photoSrc("route66") },
  { alt: "Snowy ridge", id: "ridge", name: "Dolomites", role: "January 2025", src: photoSrc("dolomites") },
];

export default function PhotoStackDemo() {
  return (
    <div className="flex min-h-80 items-center justify-center py-6">
      <PhotoStack photos={photos} />
    </div>
  );
}
