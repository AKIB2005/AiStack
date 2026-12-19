import type { Metadata } from "next";
import Link from "next/link";
import { KINDS, countByCategory } from "@/content";
import { PageShell } from "@/components/page-shell";
import { Icon } from "@/lib/icons";

export const metadata: Metadata = { title: "All categories", description: "Every kind of resource on AiStack and how it is organised." };

export default function CategoriesPage() {
  return (
    <PageShell>
      <h1 className="mb-1 text-3xl font-black tracking-tight">All categories</h1>
      <p className="mb-6 text-muted">Every item belongs to one kind and exactly one category. Tags cut across categories.</p>
      <div className="space-y-8">
        {KINDS.map((k) => {
          const counts = countByCategory(k.id);
          return (
            <section key={k.id}>
              <div className="mb-3 flex items-center gap-2">
                <Icon name={k.icon} className="size-5 text-accent" />
                <h2 className="text-xl font-bold">
                  <Link href={`/${k.id}`} className="hover:text-accent">{k.name}</Link>
                </h2>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {k.categories.filter((c) => counts[c.id]).map((c) => (
                  <Link
                    key={c.id}
                    href={`/${k.id}/category/${c.id}`}
                    className="group flex gap-3 rounded-xl border border-border bg-surface p-4 transition hover:border-accent"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                      <Icon name={c.icon} className="size-4" />
                    </span>
                    <span>
                      <span className="flex items-center gap-2 font-semibold group-hover:text-accent">
                        {c.name} <span className="text-xs font-normal text-subtle">{counts[c.id] ?? 0}</span>
                      </span>
                      <span className="mt-0.5 block text-sm text-muted">{c.description}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </PageShell>
  );
}
