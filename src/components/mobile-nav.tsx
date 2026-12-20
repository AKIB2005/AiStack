"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { createPortal } from "react-dom";

const LINKS = [
  ["/home", "Home"],
  ["/components", "Components"],
  ["/prompts", "Prompts"],
  ["/skills", "Claude Skills"],
  ["/agents", "Subagents"],
  ["/rules", "Agent Rules"],
  ["/templates", "Templates"],
  ["/saved", "Saved"],
  ["/connect", "Connect your agent"],
] as const;

export function MobileNav() {
  const [open, setOpen] = useState(false);
  return (
    <div className="lg:hidden">
      <button onClick={() => setOpen(true)} aria-label="Open menu" className="flex size-9 items-center justify-center rounded-lg hover:bg-surface-2">
        <Menu className="size-5" />
      </button>
      {open &&
        createPortal(
        <div className="fixed inset-0 z-50 bg-black/40" onClick={() => setOpen(false)}>
          <nav
            aria-label="Mobile"
            className="h-full w-72 overflow-y-auto bg-surface p-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="font-bold">AiStack</span>
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="rounded-lg p-1.5 hover:bg-surface-2">
                <X className="size-5" />
              </button>
            </div>
            <ul className="space-y-1">
              {LINKS.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 hover:bg-brand-soft hover:text-brand">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>,
          document.body,
        )}
    </div>
  );
}
