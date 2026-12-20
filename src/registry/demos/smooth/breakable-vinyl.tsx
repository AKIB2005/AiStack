"use client";

import BreakableVinyl from "@/registry/aistack/smooth/breakable-vinyl";
import { photoSrc } from "@/registry/aistack/smooth/scene-art";
import { useRef, useState } from "react";

export default function BreakableVinylDemo() {
  const boundsRef = useRef<HTMLDivElement>(null);
  const [sound, setSound] = useState(false);
  const [reset, setReset] = useState(0);
  return (
    <div
      className="relative grid h-[360px] w-full max-w-xl place-items-center overflow-clip rounded-xl border bg-muted/30"
      ref={boundsRef}
    >
      <BreakableVinyl
        alt="Late Night Drive sleeve"
        boundsRef={boundsRef}
        className="w-28 sm:w-36"
        cover={photoSrc("late-night-drive")}
        key={reset}
        sound={sound}
        turn={-8}
      />
      <div className="absolute right-3 bottom-3 flex gap-2">
        <button
          aria-pressed={sound}
          className="rounded-md border bg-background px-3 py-1.5 text-sm hover:bg-accent"
          onClick={() => setSound((s) => !s)}
          type="button"
        >
          Sound {sound ? "on" : "off"}
        </button>
        <button
          className="rounded-md border bg-background px-3 py-1.5 text-sm hover:bg-accent"
          onClick={() => setReset((r) => r + 1)}
          type="button"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
