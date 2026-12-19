"use client";

import WaveReveal from "@/registry/aistack/anim/wave-reveal";

export default function WaveRevealDemo() {
  return (
    <WaveReveal
      text="Hello World"
      direction="down"
      mode="letter"
      duration="1000ms"
      delay={0}
      blur
      className="text-foreground"
    />
  );
}
