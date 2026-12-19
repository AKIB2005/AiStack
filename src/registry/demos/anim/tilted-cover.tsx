"use client";

import TiltedCover from "@/registry/aistack/anim/tilted-cover";
import { scene } from "@/registry/aistack/anim/placeholder-images";

export default function TiltedCoverDemo() {
  return (
    <TiltedCover
      direction="left"
      tiltCover
      image={{
        alt: "Illustrated landscape",
        src: scene(0),
      }}
    >
      <div className="p-3">
        <div className="mb-2 text-lg font-semibold leading-tight text-foreground">
          Golden hour trail
        </div>
        <p className="text-[13px] text-muted-foreground">
          A short ridge walk that ends above the valley just as the sun drops
          behind the hills.
        </p>
      </div>
    </TiltedCover>
  );
}
