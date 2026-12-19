/**
 * ShimmerText: a soft light sweep across text, for "Generating…" and
 * "Searching the web…" states. Pure CSS, works in server components.
 */
export interface ShimmerTextProps {
  children: React.ReactNode;
  /** Seconds for one sweep. */
  duration?: number;
  className?: string;
}

export function ShimmerText({ children, duration = 2.2, className = "" }: ShimmerTextProps) {
  return (
    <span
      className={`ab-shimmer inline-block bg-clip-text font-medium text-transparent ${className}`}
      style={{ animationDuration: `${duration}s` }}
    >
      {children}
      <style>{`
        .ab-shimmer {
          background-image: linear-gradient(110deg, #737373 35%, #fafafa 50%, #737373 65%);
          background-size: 250% 100%;
          animation: ab-shimmer linear infinite;
        }
        @keyframes ab-shimmer { from { background-position: 100% 0 } to { background-position: -150% 0 } }
        @media (prefers-reduced-motion: reduce) { .ab-shimmer { animation: none } }
      `}</style>
    </span>
  );
}

export default ShimmerText;
