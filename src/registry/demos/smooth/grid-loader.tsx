"use client";

import type { PresetPattern } from "@/registry/aistack/smooth/grid-loader";
import GridLoader from "@/registry/aistack/smooth/grid-loader";
import { useState } from "react";

const PATTERNS: PresetPattern[] = [
  "plus-full",
  "corners",
  "frame",
  "wave-lr",
  "line-diag-1",
  "breathing",
  "chaos",
  "border",
];
const COLORS = ["white", "blue", "green", "amber", "red"] as const;
const MODES = ["pulse", "stagger", "sequence"] as const;

export default function GridLoaderDemo() {
  const [pattern, setPattern] = useState<PresetPattern>("plus-full");
  const [color, setColor] = useState<(typeof COLORS)[number]>("blue");
  const [mode, setMode] = useState<(typeof MODES)[number]>("pulse");
  const [rounded, setRounded] = useState(false);

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-6">
      <div className="grid size-40 place-items-center rounded-2xl bg-neutral-950">
        <GridLoader
          blur={1}
          color={color}
          mode={mode}
          pattern={pattern}
          rounded={rounded}
          sequence={mode === "sequence" ? ["corners", "plus-full", "frame", "breathing"] : undefined}
          size="lg"
        />
      </div>
      <div className="flex flex-wrap justify-center gap-1.5">
        {PATTERNS.map((p) => (
          <button
            aria-pressed={p === pattern}
            className="rounded-md border px-2 py-1 text-xs hover:bg-accent aria-pressed:bg-foreground aria-pressed:text-background"
            key={p}
            onClick={() => setPattern(p)}
            type="button"
          >
            {p}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
        <select
          aria-label="Color"
          className="rounded-md border bg-background px-2 py-1"
          onChange={(e) => setColor(e.currentTarget.value as (typeof COLORS)[number])}
          value={color}
        >
          {COLORS.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <select
          aria-label="Mode"
          className="rounded-md border bg-background px-2 py-1"
          onChange={(e) => setMode(e.currentTarget.value as (typeof MODES)[number])}
          value={mode}
        >
          {MODES.map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
        <label className="flex items-center gap-1.5">
          <input checked={rounded} onChange={(e) => setRounded(e.currentTarget.checked)} type="checkbox" />
          Rounded
        </label>
      </div>
    </div>
  );
}
