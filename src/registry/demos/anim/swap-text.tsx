"use client";

import SwapText from "@/registry/aistack/anim/swap-text";

export default function SwapTextDemo() {
  return (
    <SwapText
      initialText="Open"
      finalText="Close"
      supportsHover
      disableClick={false}
    />
  );
}
