"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { createPortal } from "react-dom";
import { Activity, ArrowUpRight, Boxes, Database, Home, LayoutDashboard, Lock, Menu, Plus, ScrollText, Users, X } from "lucide-react";
import { LogoMark } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { UserMenu } from "@/components/user-menu";
import { cn } from "@/lib/utils";
import { lockAdmin } from "../pin-actions";

const UNLOCK = "/admin/unlock";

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

/** Same look as the site's left rail (components/left-sidebar.tsx). */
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
                "flex items-center gap-3 rounded-lg px-3 py-2 text-fg hover:bg-brand-soft hover:text-brand",
                active && "bg-brand-soft font-semibold text-brand",
              )}
            >
              <Icon className={cn("size-[18px]", active ? "text-brand" : "text-dim")} />
              <span className="flex-1">{label}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function AdminRail({ className }: { className?: string }) {
  const pathname = usePathname();
  if (pathname === UNLOCK) return <div className={className} />;
  return (
    <nav aria-label="Admin" className={cn("space-y-6 text-[15px]", className)}>
      <Links />
      <div>
        <h2 className="px-3 pb-2 text-sm font-bold">Shortcuts</h2>
        <ul className="space-y-0.5 text-sm">
          <li>
            <Link href="/admin/resources/new" className="flex items-center gap-3 rounded-lg px-3 py-1.5 text-dim hover:bg-brand-soft hover:text-brand">
              <Plus className="size-4" /> Add resource
            </Link>
          </li>
          <li>
            <Link href="/home" className="flex items-center gap-3 rounded-lg px-3 py-1.5 text-dim hover:bg-brand-soft hover:text-brand">
              <Home className="size-4" /> Back to the site
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

/** The site header (components/site-header.tsx) with an Admin badge and admin menu on mobile. */
export function AdminHeader() {
  const [open, setOpen] = useState(false);
  const locked = usePathname() === UNLOCK;
  return (
    <header className="sticky top-0 z-40 h-16 border-b border-line bg-surface/85 backdrop-blur">
      <div className="mx-auto flex h-full max-w-[1320px] items-center justify-between gap-3 px-3 sm:px-4">
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setOpen(true)} aria-label="Open admin menu" className={cn("flex size-9 items-center justify-center rounded-lg hover:bg-surface-2 lg:hidden", locked && "hidden")}>
            <Menu className="size-5" />
          </button>
          <Link href="/admin" className="flex items-center gap-2" aria-label="AiStack admin">
            <LogoMark />
            <span className="text-[19px] font-extrabold tracking-tight text-fg">
              Ai<span className="bg-gradient-to-r from-[#3b82f6] to-[#7c3aed] bg-clip-text text-transparent">Stack</span>
            </span>
            <span className="rounded-md bg-fg px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-bg">Admin</span>
          </Link>
        </div>
        <nav className="flex items-center gap-1.5">
          <ThemeToggle />
          <Link
            href="/home"
            className="hidden h-9 items-center gap-1.5 rounded-lg border border-line px-3 text-sm font-semibold text-fg transition hover:border-brand hover:text-brand sm:inline-flex"
          >
            View site <ArrowUpRight className="size-4" />
          </Link>
          {!locked && (
            <form action={lockAdmin}>
              <button
                type="submit"
                title="Lock the admin panel on this browser"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line px-3 text-sm font-semibold text-fg transition hover:border-brand hover:text-brand"
              >
                <Lock className="size-4" /> <span className="hidden sm:inline">Lock</span>
              </button>
            </form>
          )}
          <UserMenu />
        </nav>
      </div>
      {open &&
        createPortal(
          <div className="fixed inset-0 z-50 bg-black/40 lg:hidden" onClick={() => setOpen(false)}>
            <nav aria-label="Admin" className="h-full w-72 overflow-y-auto bg-surface p-4 text-[15px]" onClick={(e) => e.stopPropagation()}>
              <div className="mb-4 flex items-center justify-between">
                <span className="text-lg font-extrabold">Admin</span>
                <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="flex size-9 items-center justify-center rounded-lg hover:bg-surface-2">
                  <X className="size-5" />
                </button>
              </div>
              <Links onNavigate={() => setOpen(false)} />
            </nav>
          </div>,
          document.body,
        )}
    </header>
  );
}
