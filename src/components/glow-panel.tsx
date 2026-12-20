"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * A panel whose pink-violet glow follows the pointer. Position is written to
 * CSS variables, so moving the mouse never re-renders React.
 */
export function GlowPanel({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  return (
    <section
      ref={ref}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--gx", `${e.clientX - r.left}px`);
        el.style.setProperty("--gy", `${e.clientY - r.top}px`);
      }}
      className={cn("group relative overflow-hidden", className)}
      style={{ ["--gx" as string]: "85%", ["--gy" as string]: "0%" }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none"
        style={{
          background:
            "radial-gradient(420px circle at var(--gx) var(--gy), color-mix(in oklab, #ec4899 22%, transparent), color-mix(in oklab, #8b5cf6 12%, transparent) 40%, transparent 70%)",
        }}
      />
      <div className="relative">{children}</div>
    </section>
  );
}
