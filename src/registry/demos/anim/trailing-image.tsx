"use client";

import TrailingImage from "@/registry/aistack/anim/trailing-image";

export default function TrailingImageDemo() {
  return (
    <TrailingImage className="h-96 w-full">
      <div className="h-full w-full flex items-center justify-center">
        <span className="text-[15px] text-muted-foreground">
          Move your mouse to see the trailing effect
        </span>
      </div>
    </TrailingImage>
  );
}
