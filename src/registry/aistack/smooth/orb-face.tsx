/* Copyright (c) 2024 Eduardo Calvo. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import { useReducedMotion } from "motion/react";
import type { AIState } from "@/registry/aistack/smooth/ai-state-core";
import { Face } from "@/registry/aistack/smooth/orb-face-face";
import LegacyOrbFace, {
  type AIOrbFaceProps as LegacyOrbFaceProps,
} from "@/registry/aistack/smooth/orb-face-legacy";
import type { Pose } from "@/registry/aistack/smooth/orb-face-types";

export { DEFAULT_SIZE, MAX_SIZE, MIN_SIZE, POSES } from "@/registry/aistack/smooth/orb-face-data";
export { EXPRESSIONS, type Expression, type ExpressionName } from "@/registry/aistack/smooth/orb-face-legacy";
export type { EyeShape, Outcome, Pose } from "@/registry/aistack/smooth/orb-face-types";
export { useTurn as useOrbFaceTurn } from "@/registry/aistack/smooth/orb-face-use-turn";

const STATE_POSE: Record<AIState, Pose> = {
  done: "done",
  error: "blocked",
  idle: "idle",
  listening: "listening",
  streaming: "speaking",
  thinking: "thinking",
};

export interface AIOrbFaceProps extends LegacyOrbFaceProps {
  /** Agent pose. Overrides the coarse AI state. */
  pose?: Pose;
}

export default function AIOrbFace({
  pose,
  state = "idle",
  ...props
}: AIOrbFaceProps) {
  const reduce = Boolean(useReducedMotion());

  // Keep older custom geometry, reactive audio, and palette options working.
  if (
    pose === undefined &&
    (props.expression || props.amplitude !== undefined || props.colors)
  ) {
    return <LegacyOrbFace {...props} state={state} />;
  }

  return (
    <Face
      ariaLabel={props["aria-label"]}
      className={props.className}
      gaze={props.gaze}
      pose={pose ?? STATE_POSE[state]}
      reducedMotion={reduce}
      size={props.size ?? 168}
    />
  );
}
