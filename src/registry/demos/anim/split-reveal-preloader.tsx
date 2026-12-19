"use client";

import SplitReveal from "@/registry/aistack/anim/split-reveal-preloader";
import { scene } from "@/registry/aistack/anim/placeholder-images";

const SAMPLE_IMAGES = [scene(0), scene(1), scene(2), scene(3)];

export default function SplitRevealPreloaderDemo() {
  return (
    <>
      <p className="flex items-center justify-center bg-zinc-100 px-6 py-12 text-center text-lg leading-loose tracking-tight text-balance text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100">
        Page content mounts normally. SplitReveal covers it until images load.
      </p>
      <SplitReveal
        backgroundColor="var(--background)"
        foregroundColor="var(--foreground)"
        revealDuration={0.85}
        holdMs={240}
        lockScroll={false}
      >
        <SplitReveal.Images urls={SAMPLE_IMAGES} />
        <SplitReveal.Overlay>
          <SplitReveal.Shutter side="top" />
          <SplitReveal.Shutter side="bottom" />
          <SplitReveal.Progress />
        </SplitReveal.Overlay>
      </SplitReveal>
    </>
  );
}
