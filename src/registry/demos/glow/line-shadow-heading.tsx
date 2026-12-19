"use client";

import { LineShadowText } from "@/registry/aistack/glow/line-shadow-heading";

export default function LineShadowHeadingDemo() {
  return (
    <h2 className="text-center text-5xl leading-none font-semibold tracking-tighter text-balance sm:text-7xl">
      Ship
      <LineShadowText className="ml-3 italic" shadowColor="currentColor">
        Faster
      </LineShadowText>
    </h2>
  );
}
