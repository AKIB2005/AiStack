"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Activity, ArrowUpRight, Boxes, Database, LayoutDashboard, Menu, ScrollText, Users, X } from "lucide-react";
import { LogoMark } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { UserMenu } from "@/components/user-menu";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/resources", label: "Resources", icon: Boxes },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/activity", label: "Activity", icon: Activity },
  { href: "/admin/data", label: "Data", icon: Database },
  { href: "/admin/audit", label: "Audit log", icon: ScrollText },
];

function isActive(pathname: string, href: string) {
  return href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
}

function Links({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <ul className="space-y-0.5">
      {LINKS.map(({ href, label, icon: Icon }) => {
        const active = isActive(pathname, href);
        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition",
                active ? "bg-brand-soft text-brand" : "text-dim hover:bg-surface-2 hover:text-fg",
              )}
            >
              <Icon className="size-4" />
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function Brand() {
  return (
    <Link href="/admin" className="flex items-center gap-2 px-2">
      <LogoMark className="size-7" />
      <span className="text-[17px] font-extrabold tracking-tight">AiStack</span>
      <span className="rounded-md bg-fg px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-bg">Admin</span>
    </Link>
  );
}

/** Left rail on desktop. */
export function AdminNav() {
  return (
    <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-line bg-surface px-3 py-4 lg:flex">
      <Brand />
      <nav aria-label="Admin" className="mt-6 flex-1">
        <Links />
      </nav>
      <Link href="/home" className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-dim hover:bg-surface-2 hover:text-fg">
        Back to site <ArrowUpRight className="size-4" />
      </Link>
    </aside>
  );
}

/** Top bar: page title from the path, mobile menu, theme and account. */
export function AdminTopBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const current = [...LINKS].reverse().find((l) => isActive(pathname, l.href));
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-line bg-surface/85 px-4 backdrop-blur sm:px-6 lg:px-8">
      <button type="button" className="rounded-lg p-1.5 text-dim hover:bg-surface-2 lg:hidden" aria-label="Open admin menu" onClick={() => setOpen(true)}>
        <Menu className="size-5" />
      </button>
      <p className="text-sm text-dim">
        Admin <span className="mx-1 text-subtle">/</span>
        <span className="font-semibold text-fg">{current?.label ?? "Overview"}</span>
      </p>
      <div className="ml-auto flex items-center gap-1.5">
        <ThemeToggle />
        <UserMenu />
      </div>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Admin menu">
          <button type="button" className="absolute inset-0 bg-black/40" aria-label="Close menu" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-64 border-r border-line bg-surface px-3 py-4">
            <div className="flex items-center justify-between">
              <Brand />
              <button type="button" className="rounded-lg p-1.5 text-dim hover:bg-surface-2" aria-label="Close menu" onClick={() => setOpen(false)}>
                <X className="size-5" />
              </button>
            </div>
            <nav aria-label="Admin" className="mt-6">
              <Links onNavigate={() => setOpen(false)} />
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
