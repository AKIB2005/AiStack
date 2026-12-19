"use client";

import { Spotlight } from "@/registry/aistack/motion/spotlight";

export default function SpotlightDemo() {
  return (
    <div className="relative aspect-video h-[200px] overflow-hidden rounded-xl bg-zinc-300/30 p-[1px] dark:bg-zinc-700/30">
      <Spotlight
        className="from-blue-600 via-blue-500 to-blue-400 blur-3xl dark:from-blue-200 dark:via-blue-300 dark:to-blue-400"
        size={124}
      />
      <div className="relative flex h-full w-full items-center justify-center rounded-xl bg-white text-sm text-zinc-500 dark:bg-black">
        Move your pointer along the border
      </div>
    </div>
  );
}
