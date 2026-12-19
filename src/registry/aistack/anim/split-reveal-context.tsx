/* Copyright (c) 2024-2026 Animata. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import { createContext, use } from "react";

import type { SplitRevealContextValue, SplitRevealInternalContextValue } from "@/registry/aistack/anim/split-reveal-types";

export const SplitRevealContext = createContext<SplitRevealContextValue | null>(null);
export const SplitRevealInternalContext = createContext<SplitRevealInternalContextValue | null>(
  null,
);

export function useSplitReveal() {
  const context = use(SplitRevealContext);
  if (!context) {
    throw new Error("SplitReveal primitives must be used within <SplitReveal>.");
  }
  return context;
}

export function useSplitRevealInternal() {
  const context = use(SplitRevealInternalContext);
  if (!context) {
    throw new Error("SplitReveal.Task and SplitReveal.Images must be used within <SplitReveal>.");
  }
  return context;
}
