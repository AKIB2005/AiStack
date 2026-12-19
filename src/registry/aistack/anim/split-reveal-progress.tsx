/* Copyright (c) 2024-2026 Animata. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import type { ComponentProps, ReactNode } from "react";

import { useSplitReveal } from "@/registry/aistack/anim/split-reveal-context";
import { SplitRevealProgressCount } from "@/registry/aistack/anim/split-reveal-progress-count";
import { SplitRevealProgressSlot } from "@/registry/aistack/anim/split-reveal-progress-slot";
import { SplitRevealProgressTrack } from "@/registry/aistack/anim/split-reveal-progress-track";
import type { SplitRevealProgressState } from "@/registry/aistack/anim/split-reveal-types";

export function SplitRevealProgress({
  className,
  children,
  ...props
}: Omit<ComponentProps<"div">, "children"> & {
  children?: ReactNode | ((state: SplitRevealProgressState) => ReactNode);
}) {
  const { phase, progress, loaded, total, foregroundColor } = useSplitReveal();

  const content =
    typeof children === "function"
      ? children({ progress, loaded, total, phase })
      : (children ?? (
          <>
            <SplitRevealProgressTrack progress={progress} foregroundColor={foregroundColor} />
            <SplitRevealProgressCount
              loaded={loaded}
              total={total}
              foregroundColor={foregroundColor}
            />
          </>
        ));

  return (
    <SplitRevealProgressSlot className={className} {...props}>
      {content}
    </SplitRevealProgressSlot>
  );
}
