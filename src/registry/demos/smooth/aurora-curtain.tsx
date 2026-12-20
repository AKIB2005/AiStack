"use client";

import type { ReactNode, ComponentPropsWithoutRef } from "react";

import AuroraCurtain from "@/registry/aistack/smooth/aurora-curtain";
import { useState } from "react";

const PALETTES = [
  {
    colors: ["oklch(0.723 0.219 149.579)", "oklch(0.623 0.214 259.815)", "oklch(0.656 0.241 354.308)"],
    label: "Boreal",
    value: "boreal",
  },
  {
    colors: ["oklch(0.705 0.213 47.604)", "oklch(0.637 0.237 25.331)", "oklch(0.656 0.241 354.308)"],
    label: "Ember",
    value: "ember",
  },
] as const;

const DIRECTIONS = [
  { label: "Up", value: "up" },
  { label: "Down", value: "down" },
] as const;

export default function AuroraCurtainDemo() {
  const [paletteName, setPaletteName] = useState<string>(PALETTES[0].value);
  const [direction, setDirection] = useState<"up" | "down">("up");
  const [paused, setPaused] = useState(false);
  const palette =
    PALETTES.find(({ value }) => value === paletteName) ?? PALETTES[0];

  return (
    <div className="w-full max-w-lg">
      <AuroraCurtain
        bands={4}
        blur={0.34}
        className="aspect-[16/10] w-full rounded-xl bg-neutral-950 dark:bg-neutral-50 [&_canvas]:brightness-150"
        colors={[...palette.colors]}
        direction={direction}
        paused={paused}
        speed={2.2}
      />
      <DemoOptionsPanel>
        <DemoOptionSelect
          label="Palette"
          onChange={(event) => setPaletteName(event.currentTarget.value)}
          options={PALETTES}
          value={paletteName}
        />
        <DemoOptionSelect
          label="Direction"
          onChange={(event) =>
            setDirection(event.currentTarget.value === "down" ? "down" : "up")
          }
          options={DIRECTIONS}
          value={direction}
        />
        <DemoOptionButton onClick={() => setPaused((value) => !value)}>
          {paused ? "Resume" : "Pause"}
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

function DemoOptionSelect({
  label,
  options,
  ...props
}: Omit<ComponentPropsWithoutRef<"select">, "children"> & {
  label: string;
  options: readonly { label: string; value: string }[];
}) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <select className="rounded-md border bg-background px-2 py-1.5 text-sm" {...props}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function DemoOptionsPanel({ children }: { children: ReactNode }) {
  return <div className="mt-3 flex flex-wrap items-center justify-end gap-2">{children}</div>;
}
