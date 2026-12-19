/**
 * GradientBorderButton: a button with a slowly turning gradient border.
 * Pure CSS (@property + conic-gradient); falls back to a still border.
 */
export interface GradientBorderButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  colors?: string[];
}

export function GradientBorderButton({
  colors = ["#6366f1", "#ec4899", "#f59e0b", "#22d3ee", "#6366f1"],
  className = "",
  children,
  ...props
}: GradientBorderButtonProps) {
  return (
    <button
      {...props}
      className={`ab-gb relative inline-flex items-center justify-center rounded-full p-[1.5px] text-sm font-medium ${className}`}
      style={{ ["--ab-gb" as string]: colors.join(", ") }}
    >
      <span className="relative z-10 rounded-full bg-white px-5 py-2 text-neutral-900 dark:bg-neutral-950 dark:text-white">{children}</span>
      <style>{`
        @property --ab-angle { syntax: "<angle>"; initial-value: 0deg; inherits: false; }
        .ab-gb { background: conic-gradient(from var(--ab-angle), var(--ab-gb)); animation: ab-spin 4s linear infinite; }
        .ab-gb:hover { filter: drop-shadow(0 0 10px rgba(99,102,241,.45)); }
        @keyframes ab-spin { to { --ab-angle: 360deg } }
        @media (prefers-reduced-motion: reduce) { .ab-gb { animation: none } }
      `}</style>
    </button>
  );
}

export default GradientBorderButton;
