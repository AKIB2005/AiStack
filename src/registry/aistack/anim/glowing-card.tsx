/* Copyright (c) 2024-2026 Animata. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
import type React from "react";

import { cn } from "@/lib/utils";

interface GlowCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Starting gradient color.
   */
  fromColor?: string;
  /**
   * Middle gradient color.
   */
  viaColor?: string;
  /**
   * Ending gradient color.
   */
  toColor?: string;
}

export default function GlowingCard({
  fromColor = "#4158D0",
  viaColor = "#C850C0",
  toColor = "#FFCC70",
  className,
  ...props
}: GlowCardProps) {
  const gradient = `linear-gradient(to right, ${fromColor}, ${viaColor}, ${toColor})`;

  return (
    <div
      className={cn(
        "aspect-[3/4] w-72 rounded-4xl [corner-shape:squircle] p-0.5 shadow-[0_0_0_1px_rgb(0_0_0/0.04),0_1px_1px_rgb(0_0_0/0.03),0_4px_8px_-2px_rgb(0_0_0/0.05),0_16px_32px_-12px_rgb(0_0_0/0.12)] dark:shadow-[0_0_0_1px_rgb(255_255_255/0.08),inset_0_1px_0_rgb(255_255_255/0.08),0_16px_32px_-12px_rgb(0_0_0/0.6)] transition-[box-shadow,filter] duration-500 ease-in-out hover:shadow-[0_0_20px_rgba(255,204,112,0.7),0_0_40px_rgba(200,80,192,0.5),0_0_60px_rgba(65,88,208,0.3)] hover:brightness-150",
        className,
      )}
      style={{ backgroundImage: gradient }}
      {...props}
    >
      <div className="relative h-full overflow-hidden rounded-[30px] [corner-shape:squircle]">
        <div
          aria-hidden
          className="blur-[20px] pointer-events-none absolute inset-0 rounded-[30px] [corner-shape:squircle] transition-[filter] duration-500 ease-in-out"
          style={{ backgroundImage: gradient }}
        />
        <div className="relative flex h-full flex-col gap-2 bg-blue-950 p-6">
          <div className="text-lg font-semibold leading-tight text-white">Glowing</div>
          <div className="flex-1 text-[15px] text-white/80">
            A glowing card is a card that glows.
          </div>
        </div>
      </div>
    </div>
  );
}
