"use client";

import type { ReactNode, ComponentPropsWithoutRef } from "react";

import RansomNote from "@/registry/aistack/smooth/ransom-note";
import { useState } from "react";

export default function RansomNoteDemo() {
  const [seed, setSeed] = useState(1);
  const [runId, setRunId] = useState(0);

  return (
    <div className="grid min-h-56 w-full place-items-center text-center">
      <RansomNote
        animate="assemble"
        className="text-3xl"
        key={`${seed}-${runId}`}
        seed={seed}
        stagger={0.04}
        text="CUT AND PASTE"
      />
      <DemoOptionsPanel>
        <DemoOptionButton onClick={() => setSeed((value) => value + 1)}>
          Shuffle letters
        </DemoOptionButton>
        <DemoOptionButton onClick={() => setRunId((value) => value + 1)}>
          Replay
        </DemoOptionButton>
      </DemoOptionsPanel>
    </div>
  );
}

function DemoOptionButton({ className = "", ...props }: ComponentPropsWithoutRef<"button">) {
  return (
    <button
      className={`rounded-md border px-3 py-1.5 text-sm transition-colors hover:bg-accent aria-pressed:bg-accent ${className}`}
      type="button"
      {...props}
    />
  );
}

function DemoOptionsPanel({ children }: { children: ReactNode }) {
  return <div className="mt-3 flex flex-wrap items-center justify-end gap-2">{children}</div>;
}
