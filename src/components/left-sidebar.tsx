import Link from "next/link";
import { KINDS, countByCategory, listResources } from "@/content";
import { Icon } from "@/lib/icons";
import { cn } from "@/lib/utils";

const MAIN = [
  { href: "/", label: "Home", icon: "Home" },
  ...KINDS.map((k) => ({ href: `/${k.id}`, label: k.name, icon: k.icon, count: listResources(k.id).length })),
  { href: "/categories", label: "All categories", icon: "Tags" },
  { href: "/connect", label: "Connect your agent", icon: "Plug" },
  { href: "/sources", label: "Sources & licenses", icon: "BookOpen" },
];

/** dev.to-style left rail: main links, then every component category with counts. */
export function LeftSidebar({ className }: { className?: string }) {
  const counts = countByCategory("components");
  const components = KINDS[0];
  return (
    <nav aria-label="Main" className={cn("space-y-6 text-[15px]", className)}>
      <ul className="space-y-0.5">
        {MAIN.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="flex items-center gap-3 rounded-lg px-3 py-2 text-fg hover:bg-accent-soft hover:text-accent">
              <Icon name={l.icon} className="size-[18px] text-muted" />
              <span className="flex-1">{l.label}</span>
              {"count" in l && <span className="text-xs tabular-nums text-subtle">{l.count}</span>}
            </Link>
          </li>
        ))}
      </ul>
      <div>
        <h2 className="px-3 pb-2 text-sm font-bold">Component categories</h2>
        <ul className="space-y-0.5">
          {components.categories.filter((c) => counts[c.id]).map((c) => (
            <li key={c.id}>
              <Link
                href={`/components/category/${c.id}`}
                className="flex items-center gap-3 rounded-lg px-3 py-1.5 text-sm text-muted hover:bg-accent-soft hover:text-accent"
              >
                <Icon name={c.icon} className="size-4" />
                <span className="flex-1">{c.name}</span>
                <span className="text-xs tabular-nums text-subtle">{counts[c.id] ?? 0}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
