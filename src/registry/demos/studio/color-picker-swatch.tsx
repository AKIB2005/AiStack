"use client";

import { useState } from "react";

import { ColorPicker } from "@/registry/aistack/studio/color-picker-swatch";

const tokens = [
  { name: "Primary", initial: "#6366f1" },
  { name: "Accent", initial: "#ec4899" },
  { name: "Success", initial: "#22c55e" },
];

export default function ColorPickerSwatchDemo() {
  const [colors, setColors] = useState(tokens.map((t) => t.initial));

  return (
    <div className="flex w-full max-w-sm flex-col gap-4 rounded-xl border p-5">
      <p className="text-sm font-medium">Theme colors</p>
      {tokens.map((token, i) => (
        <div
          key={token.name}
          className="flex items-center justify-between gap-4"
        >
          <span className="text-muted-foreground text-sm">{token.name}</span>
          <ColorPicker
            color={colors[i]}
            onChange={(c) =>
              setColors((prev) => prev.map((v, j) => (j === i ? c : v)))
            }
          />
        </div>
      ))}
      <div
        className="h-10 rounded-lg"
        style={{
          background: `linear-gradient(90deg, ${colors.join(", ")})`,
        }}
      />
    </div>
  );
}
