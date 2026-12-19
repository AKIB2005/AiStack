import Link from "next/link";
import { SITE } from "@/lib/utils";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border bg-surface">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-2 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          <span className="font-semibold text-fg">{SITE.name}</span>: {SITE.tagline}
        </p>
        <nav className="flex gap-4">
          <Link href="/sources" className="hover:text-fg">Sources & licenses</Link>
          <Link href="/llms.txt" className="hover:text-fg">llms.txt</Link>
          <a href={SITE.github} className="hover:text-fg">GitHub</a>
        </nav>
      </div>
    </footer>
  );
}
