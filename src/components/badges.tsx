import Link from "next/link";
import { cn } from "@/lib/utils";
import { SOURCES } from "@/content/taxonomy";
import type { SourceId } from "@/content/types";

export function Tag({ tag, className }: { tag: string; className?: string }) {
  return (
    <span className={cn("rounded-md px-1.5 py-0.5 text-[13px] text-muted transition hover:bg-surface-2 hover:text-fg", className)}>
      <span className="text-subtle">#</span>
      {tag}
    </span>
  );
}

const SOURCE_COLORS: Record<SourceId, string> = {
  aistack: "bg-[#2f6bff] text-white",
  "react-bits": "bg-[#5227ff] text-white",
  affectui: "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900",
  anthropic: "bg-[#d97757] text-white",
  shadcn: "bg-neutral-800 text-white",
  community: "bg-emerald-600 text-white",
};

export function SourceAvatar({ source, size = "md" }: { source: SourceId; size?: "sm" | "md" }) {
  const s = SOURCES[source];
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-bold",
        SOURCE_COLORS[source],
        size === "sm" ? "size-5 text-[10px]" : "size-8 text-xs",
      )}
      aria-hidden
    >
      {s.name.replace(/[^A-Za-z]/g, "").slice(0, 2)}
    </span>
  );
}

export function KindPill({ href, children, className }: { href?: string; children: React.ReactNode; className?: string }) {
  const cls = cn("inline-flex items-center gap-1 rounded-full border border-border bg-surface px-2 py-0.5 text-xs font-medium text-muted", className);
  return href ? (
    <Link href={href} className={cn(cls, "hover:border-accent hover:text-accent")}>
      {children}
    </Link>
  ) : (
    <span className={cls}>{children}</span>
  );
}
