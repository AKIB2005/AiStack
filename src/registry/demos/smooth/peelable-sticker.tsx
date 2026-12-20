"use client";

import PeelableSticker from "@/registry/aistack/smooth/peelable-sticker";
import { photoSrc } from "@/registry/aistack/smooth/scene-art";
import { useRef, useState } from "react";

export default function PeelableStickerDemo() {
  const boundsRef = useRef<HTMLDivElement>(null);
  const [sound, setSound] = useState(false);
  const [reset, setReset] = useState(0);
  return (
    <div
      className="relative grid h-[360px] w-full max-w-xl place-items-center overflow-clip rounded-xl border bg-muted/30"
      ref={boundsRef}
    >
      <PeelableSticker
        back={
          <div
            aria-label="Photo back"
            className="grid size-full place-items-center bg-card p-3 font-medium text-sm"
          >
            Summer, Lisbon
          </div>
        }
        backClassName="size-full rounded-sm"
        boundsRef={boundsRef}
        key={reset}
        label="Turn the photo over"
        sound={sound}
        tearable
      >
        <div className="relative h-36 w-36 rounded-sm bg-card p-1.5 pb-5 shadow-sm">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt="A hillside at sunset"
            className="size-full select-none object-cover"
            draggable={false}
            src={photoSrc("lisbon")}
          />
        </div>
      </PeelableSticker>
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
