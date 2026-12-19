"use client";

import CollabCard from "@/registry/aistack/anim/collab-card";

export default function CollabCardDemo() {
  return (
    <div className="w-full">
      <CollabCard
        greeting="hello!"
        eyebrow="Now in multiplayer"
        intro="editing"
        conjunction="&"
        trailing=""
        liveLabel="Live · 4 editing"
        className="rounded-xl"
      />
    </div>
  );
}
