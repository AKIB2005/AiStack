/**
 * TokenMeter: how a conversation is using the model's context window.
 * One bar split into segments, with a legend and the total.
 */
export interface TokenSegment {
  label: string;
  tokens: number;
  /** Any CSS colour. */
  color: string;
}

export interface TokenMeterProps {
  segments: TokenSegment[];
  limit: number;
  className?: string;
}

const fmt = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k` : `${n}`);

export function TokenMeter({ segments, limit, className = "" }: TokenMeterProps) {
  const used = segments.reduce((sum, s) => sum + s.tokens, 0);
  const pct = Math.min(100, (used / limit) * 100);
  const tone = pct > 90 ? "text-red-500" : pct > 70 ? "text-amber-500" : "text-neutral-500";

  return (
    <div className={`w-full max-w-md space-y-2 text-sm ${className}`}>
      <div className="flex items-baseline justify-between">
        <span className="font-medium text-neutral-800 dark:text-neutral-100">Context window</span>
        <span className={`tabular-nums ${tone}`}>
          {fmt(used)} / {fmt(limit)} · {pct.toFixed(0)}%
        </span>
      </div>
      <div
        className="flex h-2.5 w-full overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-800"
        role="meter"
        aria-valuemin={0}
        aria-valuemax={limit}
        aria-valuenow={used}
        aria-label="Context window used"
      >
        {segments.map((s) => (
          <div
            key={s.label}
            title={`${s.label}: ${fmt(s.tokens)}`}
            className="h-full transition-[width] duration-500 first:rounded-l-full"
            style={{ width: `${(s.tokens / limit) * 100}%`, background: s.color }}
          />
        ))}
      </div>
      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-neutral-500 dark:text-neutral-400">
        {segments.map((s) => (
          <li key={s.label} className="flex items-center gap-1.5">
            <span className="size-2 rounded-full" style={{ background: s.color }} />
            {s.label} <span className="tabular-nums">{fmt(s.tokens)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TokenMeter;
