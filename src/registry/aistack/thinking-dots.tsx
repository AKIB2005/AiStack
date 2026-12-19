"use client";

/**
 * ThinkingDots: the "model is thinking" indicator.
 * Three dots that rise in turn, with an optional label. Respects reduced motion.
 */
export interface ThinkingDotsProps {
  label?: string;
  /** Dot colour, any CSS colour. */
  color?: string;
  size?: number;
  className?: string;
}

export function ThinkingDots({
  label = "Thinking",
  color = "currentColor",
  size = 6,
  className = "",
}: ThinkingDotsProps) {
  return (
    <span
      role="status"
      aria-live="polite"
      className={`inline-flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400 ${className}`}
    >
      {label && <span>{label}</span>}
      <span className="inline-flex items-end gap-1" aria-hidden>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="ab-thinking-dot rounded-full"
            style={{
              width: size,
              height: size,
              background: color,
              animationDelay: `${i * 160}ms`,
            }}
          />
        ))}
      </span>
      <style>{`
        .ab-thinking-dot { animation: ab-think 1.1s ease-in-out infinite; opacity: .35 }
        @keyframes ab-think { 0%, 70%, 100% { transform: translateY(0); opacity: .35 } 35% { transform: translateY(-5px); opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ab-thinking-dot { animation: none; opacity: .7 } }
      `}</style>
    </span>
  );
}

export default ThinkingDots;
