/* Copyright (c) 2024-2026 Animata. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";


import { SplitRevealImages } from "@/registry/aistack/anim/split-reveal-images";
import { SplitRevealOverlay } from "@/registry/aistack/anim/split-reveal-overlay";
import { SplitRevealProgress } from "@/registry/aistack/anim/split-reveal-progress";
import { SplitRevealProgressCount } from "@/registry/aistack/anim/split-reveal-progress-count";
import { SplitRevealProgressSlot } from "@/registry/aistack/anim/split-reveal-progress-slot";
import { SplitRevealProgressTrack } from "@/registry/aistack/anim/split-reveal-progress-track";
import { SplitRevealRoot } from "@/registry/aistack/anim/split-reveal-root";
import { SplitRevealShutter } from "@/registry/aistack/anim/split-reveal-shutter";
import { SplitRevealTask } from "@/registry/aistack/anim/split-reveal-task";

const SplitReveal = Object.assign(SplitRevealRoot, {
  Overlay: SplitRevealOverlay,
  Shutter: SplitRevealShutter,
  Progress: SplitRevealProgress,
  ProgressTrack: SplitRevealProgressTrack,
  ProgressCount: SplitRevealProgressCount,
  ProgressSlot: SplitRevealProgressSlot,
  Task: SplitRevealTask,
  Images: SplitRevealImages,
});

export default SplitReveal;

export { usePrefersReducedMotion } from "@/registry/aistack/anim/use-prefers-reduced-motion";
export { useSplitReveal, useSplitRevealInternal } from "@/registry/aistack/anim/split-reveal-context";
export { executeTask } from "@/registry/aistack/anim/split-reveal-execute-task";
export { SplitRevealImages } from "@/registry/aistack/anim/split-reveal-images";
export { SplitRevealOverlay, SplitRevealOverlay as SplitRevealOverlayFrame } from "@/registry/aistack/anim/split-reveal-overlay";
export { preloadImages } from "@/registry/aistack/anim/split-reveal-preload-images";
export { SplitRevealProgress } from "@/registry/aistack/anim/split-reveal-progress";
export { SplitRevealProgressCount } from "@/registry/aistack/anim/split-reveal-progress-count";
export { SplitRevealProgressSlot } from "@/registry/aistack/anim/split-reveal-progress-slot";
export { SplitRevealProgressTrack } from "@/registry/aistack/anim/split-reveal-progress-track";
export { SplitRevealRoot } from "@/registry/aistack/anim/split-reveal-root";
export { SplitRevealShutter } from "@/registry/aistack/anim/split-reveal-shutter";
export { SplitRevealTask } from "@/registry/aistack/anim/split-reveal-task";
export type {
  PreloaderPhase,
  SplitRevealContextValue,
  SplitRevealInternalContextValue,
  SplitRevealProgressReporter,
  SplitRevealProgressState,
  SplitRevealRootProps,
  SplitRevealTaskContext,
  SplitRevealTaskDefinition,
  SplitRevealTaskGenerator,
  SplitRevealTaskRun,
} from "@/registry/aistack/anim/split-reveal-types";
