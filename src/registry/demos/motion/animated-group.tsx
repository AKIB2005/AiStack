"use client";

import { useState } from "react";
import { AnimatedGroup } from "@/registry/aistack/motion/animated-group";

const TILES = [
  "from-rose-400 to-orange-300",
  "from-sky-400 to-indigo-400",
  "from-emerald-400 to-teal-300",
  "from-violet-400 to-fuchsia-400",
  "from-amber-300 to-yellow-200",
  "from-cyan-400 to-blue-500",
];

export default function AnimatedGroupDemo() {
  const [run, setRun] = useState(0);
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-4">
      <AnimatedGroup key={run} className="grid w-full grid-cols-3 gap-3" preset="scale">
        {TILES.map((tile) => (
          <div key={tile} className={`aspect-square rounded-lg bg-gradient-to-br ${tile}`} />
        ))}
      </AnimatedGroup>
      <button
        type="button"
        onClick={() => setRun((r) => r + 1)}
        className="rounded-md border border-border px-3 py-1.5 text-sm text-foreground hover:bg-muted"
      >
        Replay
      </button>
    </div>
  );
}
