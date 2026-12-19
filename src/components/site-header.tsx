import Link from "next/link";
import { Plug } from "lucide-react";
import { SITE } from "@/lib/utils";
import { CommandPalette } from "./command-palette";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 h-14 border-b border-line bg-surface/90 backdrop-blur">
      <div className="mx-auto flex h-full max-w-[1320px] items-center gap-3 px-3 sm:px-4">
        <MobileNav />
        <Logo />
        <div className="flex flex-1 justify-end md:justify-start">
          <CommandPalette />
        </div>
        <nav className="flex items-center gap-1">
          <a
            href={SITE.github}
            className="hidden rounded-lg px-3 py-2 text-sm font-medium text-dim hover:bg-surface-2 hover:text-fg sm:block"
          >
            GitHub
          </a>
          <ThemeToggle />
          <Link
            href="/connect"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-brand px-3 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white"
          >
            <Plug className="size-4" /> <span className="hidden sm:inline">Connect</span> MCP
          </Link>
        </nav>
      </div>
    </header>
  );
}
