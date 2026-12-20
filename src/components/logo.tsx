import Link from "next/link";
import { cn } from "@/lib/utils";

/** The AiStack mark: three stacked layers on a blue-to-violet tile. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("size-8", className)} aria-hidden>
      <defs>
        <linearGradient id="aistack-tile" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3b82f6" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#aistack-tile)" />
      <path d="M16 7.5 25 12l-9 4.5L7 12l9-4.5Z" fill="#fff" />
      <path d="m7 16.2 9 4.5 9-4.5" fill="none" stroke="#fff" strokeOpacity=".72" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m7 20.4 9 4.5 9-4.5" fill="none" stroke="#fff" strokeOpacity=".42" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ href = "/home", className }: { href?: string; className?: string }) {
  return (
    <Link href={href} className={cn("flex items-center gap-2", className)} aria-label="AiStack home">
      <LogoMark />
      <span className="text-[19px] font-extrabold tracking-tight text-fg">
        Ai<span className="bg-gradient-to-r from-[#3b82f6] to-[#7c3aed] bg-clip-text text-transparent">Stack</span>
      </span>
    </Link>
  );
}
