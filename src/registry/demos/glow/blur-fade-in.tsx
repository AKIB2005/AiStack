"use client";

import { useState } from "react";

import { BlurFade } from "@/registry/aistack/glow/blur-fade-in";

const cards = [
  {
    title: "Plan",
    body: "Break the task into steps",
    from: "#6366f1",
    to: "#a855f7",
  },
  {
    title: "Build",
    body: "Write and run the code",
    from: "#0ea5e9",
    to: "#22c55e",
  },
  {
    title: "Review",
    body: "Check the diff and ship",
    from: "#f97316",
    to: "#ec4899",
  },
];

export default function BlurFadeInDemo() {
  const [run, setRun] = useState(0);

  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-4">
      <div key={run} className="grid w-full grid-cols-3 gap-3">
        {cards.map((card, i) => (
          <BlurFade key={card.title} delay={0.15 + i * 0.12} inView>
            <div
              className="flex h-36 flex-col justify-end rounded-xl p-3 text-white"
              style={{
                background: `linear-gradient(135deg, ${card.from}, ${card.to})`,
              }}
            >
              <p className="font-semibold">{card.title}</p>
              <p className="text-xs opacity-80">{card.body}</p>
            </div>
          </BlurFade>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setRun((r) => r + 1)}
        className="hover:bg-muted rounded-full border px-3 py-1 text-sm"
      >
        Replay
      </button>
    </div>
  );
}
