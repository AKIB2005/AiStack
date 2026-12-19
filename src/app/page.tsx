import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ALL, KINDS, featured, latest, listResources } from "@/content";
import { toCard } from "@/content/card";
import { PageShell } from "@/components/page-shell";
import { ResourceCard } from "@/components/resource-card";
import { RightSidebar } from "@/components/right-sidebar";
import { Icon } from "@/lib/icons";
import { HomeTabs } from "@/components/home-tabs";

export default function Home() {
  const feat = featured(12).map((r) => toCard(r, { cover: true }));
  const fresh = latest(12).map((r) => toCard(r, { cover: true }));
  return (
    <PageShell right={<RightSidebar />}>
      <section className="relative mb-4 overflow-hidden rounded-xl border border-line bg-surface p-6 sm:p-8">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(60% 80% at 100% 0%, color-mix(in oklab, var(--brand) 18%, transparent), transparent 70%), radial-gradient(40% 60% at 0% 100%, color-mix(in oklab, #ec4899 10%, transparent), transparent 70%)",
          }}
        />
        <div className="relative">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-line bg-surface-2 px-3 py-1 text-xs font-medium text-dim">
            <span className="size-1.5 rounded-full bg-emerald-500" /> {ALL.length} resources · MCP ready
          </p>
          <h1 className="max-w-2xl text-3xl font-black leading-[1.1] tracking-tight sm:text-5xl">
            The UI stack your <span className="text-brand">AI agent</span> can actually use.
          </h1>
          <p className="mt-3 max-w-xl text-dim sm:text-lg">
            Components, copy-ready prompts, Claude skills, subagents, agent rules and MCP servers, sorted into clear categories. Install with one command, or let
            your agent find and add them through MCP.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link href="/components" className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand px-4 text-sm font-semibold text-white hover:opacity-90">
              Browse components <ArrowRight className="size-4" />
            </Link>
            <Link href="/connect" className="inline-flex h-10 items-center rounded-lg border border-line bg-surface px-4 text-sm font-semibold hover:border-subtle">
              Connect your agent
            </Link>
          </div>
        </div>
      </section>

      <div className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-3">
        {KINDS.map((k) => (
          <Link key={k.id} href={`/${k.id}`} className="group rounded-xl border border-line bg-surface p-4 transition hover:border-brand">
            <Icon name={k.icon} className="size-5 text-brand" />
            <div className="mt-3 font-bold group-hover:text-brand">{k.name}</div>
            <div className="text-sm text-dim">
              {listResources(k.id).length} items · {k.categories.length} categories
            </div>
          </Link>
        ))}
      </div>

      <HomeTabs
        tabs={[
          { id: "featured", label: "Featured", content: <Feed items={feat} /> },
          { id: "latest", label: "Latest", content: <Feed items={fresh} /> },
        ]}
      />
    </PageShell>
  );
}

function Feed({ items }: { items: ReturnType<typeof toCard>[] }) {
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <ResourceCard key={`${item.kind}/${item.slug}`} item={item} cover={i === 0 || item.live} />
      ))}
    </div>
  );
}
