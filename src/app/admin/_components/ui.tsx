import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Same header as the site's listing pages: breadcrumb, big title with count, description. */
export function PageHeader({ title, description, actions, count, crumb }: { title: string; description?: string; actions?: ReactNode; count?: number; crumb?: { href: string; label: string } }) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-1.5 text-xs text-subtle">
          <Link href="/admin" className="hover:text-fg">Admin</Link>
          {crumb && (
            <>
              <span>/</span>
              <Link href={crumb.href} className="hover:text-fg">{crumb.label}</Link>
            </>
          )}
          <span>/</span>
          <span className="text-dim">{title}</span>
        </nav>
        <h1 className="flex items-baseline gap-3 text-3xl font-black tracking-tight">
          {title}
          {count != null && <span className="text-base font-semibold tabular-nums text-subtle">{count.toLocaleString("en-US")}</span>}
        </h1>
        {description && <p className="mt-1.5 max-w-2xl text-[15px] text-dim">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </header>
  );
}

export function Panel({ title, description, action, className, children }: { title?: string; description?: string; action?: ReactNode; className?: string; children: ReactNode }) {
  return (
    <section className={cn("rounded-xl border border-line bg-surface", className)}>
      {(title || action) && (
        <div className="flex items-start justify-between gap-3 border-b border-line px-5 py-3.5">
          <div>
            {title && <h2 className="text-sm font-semibold">{title}</h2>}
            {description && <p className="mt-0.5 text-xs text-dim">{description}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function StatCard({ label, value, hint, delta, href }: { label: string; value: number | string; hint?: string; delta?: number | null; href?: string }) {
  const body = (
    <>
      <p className="text-xs font-medium uppercase tracking-wide text-dim">{label}</p>
      <p className="mt-2 text-3xl font-black tabular-nums tracking-tight">{typeof value === "number" ? value.toLocaleString("en-US") : value}</p>
      <div className="mt-1 flex items-center gap-2 text-xs">
        {delta != null && Number.isFinite(delta) && (
          <span className={cn("rounded px-1.5 py-0.5 font-semibold", delta >= 0 ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" : "bg-red-500/10 text-red-600 dark:text-red-400")}>
            {delta >= 0 ? "+" : ""}
            {Math.round(delta)}%
          </span>
        )}
        {hint && <span className="text-dim">{hint}</span>}
      </div>
    </>
  );
  const cls = "block rounded-xl border border-line bg-surface p-5";
  return href ? (
    <Link href={href} className={cn(cls, "transition hover:border-brand")}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="px-5 py-10 text-center text-sm text-dim">{children}</p>;
}

export function Avatar({ name, image, className }: { name: string; image?: string | null; className?: string }) {
  const initials = name.split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase()).join("");
  return (
    <span className={cn("inline-flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-soft text-xs font-bold text-brand", className)}>
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt="" className="size-full object-cover" referrerPolicy="no-referrer" />
      ) : (
        initials
      )}
    </span>
  );
}

export function withinDays(date: string | Date, days: number): boolean {
  return Date.now() - new Date(date).getTime() < days * 86_400_000;
}

/** "3 min ago" style label for admin tables. */
export function ago(date: string | Date | null | undefined): string {
  if (!date) return "never";
  const s = Math.round((Date.now() - new Date(date).getTime()) / 1000);
  if (s < 60) return "just now";
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  const d = Math.round(h / 24);
  if (d < 30) return `${d} d ago`;
  return new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function Pager({ page, pages, href }: { page: number; pages: number; href: (p: number) => string }) {
  if (pages <= 1) return null;
  return (
    <div className="flex items-center justify-between gap-3 border-t border-line px-5 py-3 text-sm">
      <span className="text-dim">
        Page {page} of {pages}
      </span>
      <div className="flex gap-2">
        {page > 1 ? (
          <Link href={href(page - 1)} className="rounded-lg border border-line px-3 py-1.5 font-medium hover:border-brand hover:text-brand">
            Previous
          </Link>
        ) : null}
        {page < pages ? (
          <Link href={href(page + 1)} className="rounded-lg border border-line px-3 py-1.5 font-medium hover:border-brand hover:text-brand">
            Next
          </Link>
        ) : null}
      </div>
    </div>
  );
}
