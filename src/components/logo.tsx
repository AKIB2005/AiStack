import Link from "next/link";

/** Block wordmark in the spirit of dev.to's logo, with a stacked-layers glyph. */
export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="AiStack home">
      <span className="relative flex h-10 items-center gap-1.5 rounded-lg bg-fg px-2.5 text-bg">
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden>
          <path d="M12 3l9 5-9 5-9-5 9-5z" />
          <path d="M3 13l9 5 9-5" opacity=".7" />
          <path d="M3 17.5l9 5 9-5" opacity=".4" />
        </svg>
        <span className="text-[17px] font-black tracking-tight">
          Ai<span className="text-accent">Stack</span>
        </span>
      </span>
    </Link>
  );
}
