/* Copyright (c) 2024-2026 Animata. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import { Sparkle } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

import { cn } from "@/lib/utils";

const COLORS = ["#7c3aed", "#bae6fd", "#a78bfa", "#93c5fd", "#0284c7", "#fafafa", "#38bdf8"];

// Four-pointed stars that start around the button and drift in toward its middle.
const STARS = Array.from({ length: 20 }, (_, i) => {
  const angle = (i / 20) * Math.PI * 2 + (i % 3) * 0.4;
  const distance = 70 + ((i * 37) % 50);
  return {
    x: Math.cos(angle) * distance * 1.6,
    y: Math.sin(angle) * distance * 0.7,
    size: 3 + ((i * 7) % 6),
    color: COLORS[i % COLORS.length],
    delay: (i % 10) * 0.18,
    duration: 1.4 + ((i * 13) % 10) / 10,
  };
});

function StarField({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute left-1/2 top-1/2 z-0 transition-opacity duration-300",
        active ? "opacity-100" : "opacity-0",
      )}
    >
      {STARS.map((star, i) => (
        <motion.svg
          key={i}
          viewBox="0 0 10 10"
          width={star.size}
          height={star.size}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          initial={false}
          animate={
            active
              ? { x: [star.x, 0], y: [star.y, 0], opacity: [0, 1, 0], rotate: [0, 180] }
              : { x: star.x, y: star.y, opacity: 0, rotate: 0 }
          }
          transition={
            active
              ? { duration: star.duration, delay: star.delay, repeat: Infinity, ease: "easeIn" }
              : { duration: 0.2 }
          }
        >
          <path d="M5 0 L6.2 3.8 L10 5 L6.2 6.2 L5 10 L3.8 6.2 L0 5 L3.8 3.8 Z" fill={star.color} />
        </motion.svg>
      ))}
    </span>
  );
}

export default function AiButton() {
  const [isHovering, setIsHovering] = useState(false);

  return (
    <button
      type="button"
      className="group/ai relative my-8 h-12 rounded-full bg-linear-to-r from-blue-300/30 via-blue-500/30 via-40% to-purple-500/30 p-1 text-sm font-semibold text-white transition-transform hover:scale-110 active:scale-105"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onFocus={() => setIsHovering(true)}
      onBlur={() => setIsHovering(false)}
    >
      <div className="relative z-10 flex h-full items-center justify-center gap-2 rounded-full bg-linear-to-r from-blue-300 via-blue-500 via-40% to-purple-500 px-6 text-white">
        <Sparkle className="size-4 animate-sparkle-pulse fill-white" />
        <Sparkle
          style={{
            animationDelay: "1s",
          }}
          className="absolute bottom-2 left-5 z-20 size-2 rotate-12 animate-sparkle-pulse fill-white"
        />
        <Sparkle
          style={{
            animationDelay: "1.5s",
            animationDuration: "2.5s",
          }}
          className="absolute left-7 top-2 size-1 -rotate-12 animate-sparkle-pulse fill-white"
        />
        <Sparkle
          style={{
            animationDelay: "0.5s",
            animationDuration: "2.5s",
          }}
          className="absolute left-4 top-2.5 size-1.5 animate-sparkle-pulse fill-white"
        />

        <span>Generate thumbnails</span>
      </div>
      <StarField active={isHovering} />
    </button>
  );
}
