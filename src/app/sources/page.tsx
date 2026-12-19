import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { sourceCounts } from "@/content";
import { PageShell } from "@/components/page-shell";
import { SourceAvatar } from "@/components/badges";

export const metadata: Metadata = { title: "Sources & licenses", description: "Where every item on AiStack comes from and what its license allows." };

export default function SourcesPage() {
  return (
    <PageShell>
      <h1 className="mb-1 text-3xl font-black tracking-tight">Sources & licenses</h1>
      <p className="mb-6 max-w-2xl text-muted">
        AiStack is a catalog. Items from other libraries stay theirs: we link to the original, install from the original registry, and only
        show source code where the license allows it.
      </p>
      <div className="space-y-3">
        {sourceCounts().map(({ source: s, count }) => (
          <section key={s.id} id={s.id} className="scroll-mt-20 rounded-xl border border-border bg-surface p-5">
            <div className="flex flex-wrap items-center gap-3">
              <SourceAvatar source={s.id} />
              <h2 className="text-lg font-bold">{s.name}</h2>
              <span className="rounded-full bg-surface-2 px-2 py-0.5 text-xs text-muted">{count} items</span>
              <span className="rounded-full bg-surface-2 px-2 py-0.5 text-xs text-muted">{s.license}</span>
              {s.url.startsWith("http") && (
                <a href={s.repo ?? s.url} target="_blank" rel="noreferrer" className="ml-auto inline-flex items-center gap-1 text-sm text-accent hover:underline">
                  {s.repo ? "Repository" : "Website"} <ExternalLink className="size-3.5" />
                </a>
              )}
            </div>
            <p className="mt-2 text-sm text-muted">{s.note}</p>
          </section>
        ))}
      </div>
    </PageShell>
  );
}
