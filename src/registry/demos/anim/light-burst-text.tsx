"use client";

import LightBurst from "@/registry/aistack/anim/light-burst-text";

export default function LightBurstTextDemo() {
  return (
    <LightBurst
      text="AiStack"
      className="h-72 w-[min(540px,94vw)] rounded-lg bg-zinc-100 font-sans text-6xl font-bold text-zinc-950 sm:text-7xl dark:bg-zinc-950 dark:text-white"
    />
  );
}
