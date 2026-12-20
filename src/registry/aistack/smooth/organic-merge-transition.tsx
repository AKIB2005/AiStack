/* Copyright (c) 2024 Eduardo Calvo. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import type { ReactNode } from "react";
import SdfBlobTransition from "@/registry/aistack/smooth/sdf-blob-transition";

export interface OrganicMergeTransitionProps {
  children: ReactNode;
  className?: string;
  duration?: number;
  onRest?: () => void;
  transitionKey: string | number;
}

const OrganicMergeTransition = ({
  children,
  className,
  duration = 1120,
  onRest,
  transitionKey,
}: OrganicMergeTransitionProps) => (
  <SdfBlobTransition
    className={className}
    duration={duration}
    onRest={onRest}
    transitionKey={transitionKey}
    variant="merge"
  >
    {children}
  </SdfBlobTransition>
);

export default OrganicMergeTransition;
