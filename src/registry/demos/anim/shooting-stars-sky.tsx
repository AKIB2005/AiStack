"use client";

import ShootingStars from "@/registry/aistack/anim/shooting-stars-sky";

export default function ShootingStarsSkyDemo() {
  return (
    <ShootingStars>
      <div className="flex min-h-96 w-full flex-col items-center justify-center text-center text-zinc-900 dark:text-white">
        <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
          Make a wish
        </h2>
        <p className="mt-3 text-sm text-zinc-600 dark:text-white/60">
          Watch the sky — they keep falling.
        </p>
      </div>
    </ShootingStars>
  );
}
