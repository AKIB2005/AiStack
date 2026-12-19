/* Copyright (c) 2024-2026 Animata. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import { useCallback, useMemo } from "react";

import { preloadImages } from "@/registry/aistack/anim/split-reveal-preload-images";
import { SplitRevealTask } from "@/registry/aistack/anim/split-reveal-task";
import type { SplitRevealTaskContext } from "@/registry/aistack/anim/split-reveal-types";

export type SplitRevealImagesProps = {
  urls: string[];
};

export function SplitRevealImages({ urls }: SplitRevealImagesProps) {
  const uniqueUrls = useMemo(() => [...new Set(urls.filter(Boolean))], [urls]);

  const run = useCallback(
    ({ report, signal }: SplitRevealTaskContext) => {
      if (signal.aborted) {
        return Promise.resolve();
      }

      return preloadImages(uniqueUrls, (next) => {
        if (!signal.aborted) {
          report(next);
        }
      });
    },
    [uniqueUrls],
  );

  return <SplitRevealTask run={run} />;
}
