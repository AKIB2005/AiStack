"use client";

import HolographicCard from "@/registry/aistack/glow/holographic-card";

export default function HolographicCardDemo() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-12 overflow-hidden px-6 py-12">
      <div className="pointer-events-none absolute inset-0 z-[-1]" />

      {/* Card 1 - Default */}
      <HolographicCard
        width={316}
        height={448}
        imageSrc="data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22640%22%20height%3D%22400%22%20viewBox%3D%220%200%20640%20400%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%236366f1%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23ec4899%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20width%3D%22640%22%20height%3D%22400%22%20fill%3D%22url%28%23g%29%22/%3E%3Ccircle%20cx%3D%22512%22%20cy%3D%22100%22%20r%3D%22140%22%20fill%3D%22white%22%20fill-opacity%3D%220.12%22/%3E%3C/svg%3E"
        topText="旅"
        bottomText="創世"
        borderWidth={1}
        borderColor="rgba(255,255,255,0.1)"
        topTextHoverColor="#FBE75F"
        bottomTextHoverColor="#FBE75F"
      />
    </div>
  );
}
