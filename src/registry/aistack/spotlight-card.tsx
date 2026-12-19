"use client";

import { useRef } from "react";

/**
 * SpotlightCard: a card with a soft light that follows the pointer.
 * Uses CSS variables, so moving the pointer never re-renders React.
 */
export interface SpotlightCardProps {
  children: React.ReactNode;
  /** Any CSS colour; use transparency, e.g. rgba(99,102,241,.25). */
  color?: string;
  size?: number;
  className?: string;
}

export function SpotlightCard({ children, color = "rgba(99,102,241,.22)", size = 320, className = "" }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--x", `${e.clientX - r.left}px`);
        el.style.setProperty("--y", `${e.clientY - r.top}px`);
      }}
      className={`group relative overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900 ${className}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `radial-gradient(${size}px circle at var(--x) var(--y), ${color}, transparent 70%)` }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}

export default SpotlightCard;
