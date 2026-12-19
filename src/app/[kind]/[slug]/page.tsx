import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import {
  ALL,
  SOURCES,
  getCategory,
  getKind,
  getResource,
  listResources,
  withSite,
  type ComponentResource,
  type Kind,
  type McpResource,
  type PromptResource,
  type Resource,
  type SkillResource,
} from "@/content";
import { toCard } from "@/content/card";
import { COMPONENT_DOCS, REGISTRY_SOURCES } from "@/registry/generated";
import { Markdown } from "@/components/markdown";
import { LivePreview } from "@/components/live-preview";
import { PageShell } from "@/components/page-shell";
import { CodeBlock } from "@/components/code-block";
import { CopyButton } from "@/components/copy-button";
import { ResourceCard } from "@/components/resource-card";
import { SourceAvatar, Tag } from "@/components/badges";
import { Thumb } from "@/components/thumb";
import { Icon } from "@/lib/icons";

export function generateStaticParams() {
  return ALL.map((r) => ({ kind: r.kind, slug: r.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[kind]/[slug]">): Promise<Metadata> {
  const { kind, slug } = await params;
  const r = getKind(kind) && getResource(kind as Kind, slug);
  return r ? { title: r.title, description: r.summary } : {};
}

export default async function ResourcePage({ params }: PageProps<"/[kind]/[slug]">) {
  const { kind: kindId, slug } = await params;
  const kind = getKind(kindId);
  const r = kind && getResource(kind.id, slug);
  if (!kind || !r) notFound();
  const cat = getCategory(kind.id, r.category);
  const source = SOURCES[r.source];
  const related = listResources(kind.id, r.category)
    .filter((x) => x.slug !== r.slug)
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured))
    .slice(0, 4)
    .map(toCard);

  return (
    <PageShell>
      <div className="grid gap-4 xl:grid-cols-[1fr_300px]">
        <article className="min-w-0 space-y-4">
          <header className="rounded-xl border border-border bg-surface p-5 sm:p-6">
            <nav aria-label="Breadcrumb" className="mb-3 text-sm text-muted">
              <Link href={`/${kind.id}`} className="hover:text-fg">{kind.name}</Link>
              <span className="mx-1.5 text-subtle">/</span>
              <Link href={`/${kind.id}/category/${r.category}`} className="hover:text-fg">{cat?.name}</Link>
            </nav>
            <h1 className="text-3xl font-black tracking-tight sm:text-4xl">{r.title}</h1>
            <p className="mt-2 max-w-2xl text-muted sm:text-lg">{r.summary}</p>
            <div className="mt-3 flex flex-wrap gap-0.5">
              {r.tags.map((t) => (
                <Tag key={t} tag={t} />
              ))}
            </div>
          </header>

          {r.kind === "components" && <ComponentBody r={r} categoryIcon={cat?.icon ?? "Square"} />}
          {r.kind === "prompts" && <PromptBody r={r} />}
          {r.kind === "skills" && <SkillBody r={r} />}
          {r.kind === "mcp" && <McpBody r={r} />}
        </article>

        <aside className="space-y-4">
          <section className="rounded-xl border border-border bg-surface p-4">
            <div className="flex items-center gap-3">
              <SourceAvatar source={r.source} />
              <div>
                <div className="font-bold">{source.name}</div>
                <div className="text-xs text-muted">{source.license}</div>
              </div>
            </div>
            <p className="mt-3 text-sm text-muted">{source.note}</p>
            <dl className="mt-4 space-y-2 text-sm">
              <Row label="Type">{kind.singular}</Row>
              <Row label="Category">
                <Link href={`/${kind.id}/category/${r.category}`} className="inline-flex items-center gap-1 text-accent hover:underline">
                  <Icon name={cat?.icon ?? "Square"} className="size-3.5" /> {cat?.name}
                </Link>
              </Row>
              {r.kind === "components" && <Row label="Styling">{r.styling === "inline" ? "Self-contained" : r.styling === "css" ? "CSS" : "Tailwind"}</Row>}
              {r.kind === "mcp" && <Row label="Transport">{r.transport === "http" ? "Remote (HTTP)" : "Local (stdio)"}</Row>}
              {r.kind === "skills" && <Row label="Author">{r.author}</Row>}
              <Row label="Added">{r.added}</Row>
            </dl>
            {r.url && (
              <a
                href={r.url}
                className="mt-4 flex items-center justify-center gap-1.5 rounded-lg border border-border py-2 text-sm font-medium hover:border-subtle"
                {...(r.url.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
              >
                {r.url.startsWith("http") ? <>View on {source.name} <ExternalLink className="size-3.5" /></> : "Learn more"}
              </a>
            )}
          </section>
          <AgentHint r={r} />
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 text-lg font-bold">More in {cat?.name}</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {related.map((item) => (
              <ResourceCard key={item.slug} item={item} />
            ))}
          </div>
        </section>
      )}
    </PageShell>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-muted">{label}</dt>
      <dd className="text-right font-medium">{children}</dd>
    </div>
  );
}

function Section({ title, children, action }: { title: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-border bg-surface p-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="font-bold">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

/** What to say to an agent that has the AiStack MCP server connected. */
function agentPrompt(r: Resource): string {
  switch (r.kind) {
    case "components":
      return `Use the AiStack MCP to install the "${r.title}" component, then add it to <screen> wired to real state.`;
    case "prompts":
      return `Use the AiStack MCP to get the "${r.title}" prompt and follow it for <target>.`;
    case "skills":
      return `Use the AiStack MCP to find the "${r.title}" skill and install it into .claude/skills.`;
    case "mcp":
      return `Add the ${r.title} server to my MCP config using the command from AiStack.`;
  }
}

function AgentHint({ r }: { r: Resource }) {
  const text = agentPrompt(r);
  return (
    <section className="rounded-xl border border-border bg-accent-soft p-4">
      <h2 className="text-sm font-bold">Ask your agent</h2>
      <p className="mt-1 text-sm text-muted">With the AiStack MCP connected, paste this:</p>
      <div className="mt-2 rounded-lg border border-border bg-surface p-3 text-sm">{text}</div>
      <div className="mt-2 flex items-center justify-between">
        <Link href="/connect" className="text-xs font-medium text-accent hover:underline">Connect AiStack MCP</Link>
        <CopyButton value={text} label="Copy" />
      </div>
    </section>
  );
}

function ComponentBody({ r, categoryIcon }: { r: ComponentResource; categoryIcon: string }) {
  const local = r.localId ? REGISTRY_SOURCES[r.localId] : undefined;
  return (
    <>
      <Section title="Preview">
        {r.localId ? (
          <div
            className="flex min-h-[260px] items-center justify-center rounded-lg border border-border p-6"
            style={{ backgroundImage: "radial-gradient(var(--border) 1px, transparent 1px)", backgroundSize: "16px 16px" }}
          >
            <LivePreview id={r.localId} />
          </div>
        ) : (
          <div className="overflow-hidden rounded-lg border border-border">
            <Thumb seed={r.slug} icon={categoryIcon} className="aspect-[2.6/1]" />
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border p-3 text-sm">
              <span className="text-muted">The live demo lives on {SOURCES[r.source].name}.</span>
              {r.url && (
                <a href={r.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-medium text-accent hover:underline">
                  Open live demo <ExternalLink className="size-3.5" />
                </a>
              )}
            </div>
          </div>
        )}
      </Section>

      <Section title="Install">
        <CodeBlock code={withSite(r.install)} title="shadcn CLI" />
        {r.altInstalls && (
          <details className="mt-3 text-sm">
            <summary className="cursor-pointer text-muted hover:text-fg">Other variants ({r.altInstalls.length})</summary>
            <div className="mt-2 space-y-2">
              {r.altInstalls.map((a) => (
                <CodeBlock key={a.label} code={a.command} title={a.label} />
              ))}
            </div>
          </details>
        )}
        {local && local.dependencies.length > 0 && (
          <p className="mt-3 text-sm text-muted">Dependencies: {local.dependencies.join(", ")}</p>
        )}
      </Section>

      {r.localId && COMPONENT_DOCS[r.localId] && (
        <Section title="Docs">
          {/* The first paragraph repeats the summary shown in the header. */}
          <Markdown source={COMPONENT_DOCS[r.localId].replace(/^[^#]*?(?=###)/, "")} />
        </Section>
      )}

      {local && (
        <Section title="Code">
          <CodeBlock code={local.code} title={`components/ui/${local.file}`} maxHeight={520} />
        </Section>
      )}
    </>
  );
}

function PromptBody({ r }: { r: PromptResource }) {
  return (
    <>
      <Section
        title="Prompt"
        action={
          <a
            href={`https://claude.ai/new?q=${encodeURIComponent(r.prompt)}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-lg bg-fg px-3 py-1.5 text-xs font-semibold text-bg hover:opacity-90"
          >
            Open in Claude <ExternalLink className="size-3" />
          </a>
        }
      >
        <CodeBlock code={r.prompt} title="prompt.md" wrap />
      </Section>
      <Section title="How to use it">
        {r.variables.length > 0 && (
          <>
            <p className="text-sm text-muted">Replace these placeholders before you send it:</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {r.variables.map((v) => (
                <li key={v} className="rounded-md bg-surface-2 px-2 py-1 font-mono text-xs">{`{{${v}}}`}</li>
              ))}
            </ul>
          </>
        )}
        <p className="mt-3 text-sm text-muted">Works with: {r.worksWith.join(", ")}.</p>
      </Section>
    </>
  );
}

function SkillBody({ r }: { r: SkillResource }) {
  return (
    <>
      <Section title="Install">
        <CodeBlock code={withSite(r.install)} title={r.source === "anthropic" ? "Claude Code" : "terminal"} />
        <p className="mt-3 text-sm text-muted">
          Skills live in <code className="font-mono">.claude/skills/&lt;name&gt;/SKILL.md</code> (per project) or{" "}
          <code className="font-mono">~/.claude/skills</code> (for you everywhere). Claude reads the description and loads the skill when a task
          matches.
        </p>
      </Section>
      {r.skillMd ? (
        <Section title="SKILL.md" action={<a href={`/raw/skills/${r.slug}`} className="text-xs font-medium text-accent hover:underline">Raw file</a>}>
          <CodeBlock code={withSite(r.skillMd)} title={`.claude/skills/${r.slug}/SKILL.md`} wrap maxHeight={640} />
        </Section>
      ) : (
        <Section title="Contents">
          <p className="text-sm text-muted">
            This skill is published by {SOURCES[r.source].name}. Read its SKILL.md and any scripts on{" "}
            <a href={r.url} target="_blank" rel="noreferrer" className="text-accent hover:underline">GitHub</a> before you install it.
          </p>
        </Section>
      )}
    </>
  );
}

function McpBody({ r }: { r: McpResource }) {
  return (
    <>
      <Section title="Add to Claude Code">
        <CodeBlock code={withSite(r.claudeCommand)} title="terminal" />
      </Section>
      <Section title="Other clients (Cursor, VS Code, Windsurf…)">
        <CodeBlock code={withSite(r.jsonConfig)} title="mcp.json" />
      </Section>
      <Section title="Tools">
        <ul className="flex flex-wrap gap-1.5">
          {r.tools.map((t) => (
            <li key={t} className="rounded-md bg-surface-2 px-2 py-1 font-mono text-xs">{t}</li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-subtle">Tool names come from each server’s docs and can change between versions.</p>
      </Section>
    </>
  );
}
