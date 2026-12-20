import Link from "next/link";
import { LogoMark } from "./logo";
import { SITE } from "@/lib/utils";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line bg-surface">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-3 px-4 py-8 text-sm text-dim sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2">
          <LogoMark className="size-5" />
          <span className="font-semibold text-fg">{SITE.name}</span> · {SITE.tagline}
        </p>
        <nav className="flex gap-4">
          <Link href="/connect" className="hover:text-fg">Connect your agent</Link>
          <Link href="/llms.txt" className="hover:text-fg">llms.txt</Link>
        </nav>
      </div>
    </footer>
  );
}
