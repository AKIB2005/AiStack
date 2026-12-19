import Link from "next/link";
import { popularTags, sourceCounts, withSite, MCP_URL_COMMAND } from "@/content/sidebar-data";
import { CopyButton } from "./copy-button";
import { SourceAvatar } from "./badges";

/** dev.to-style right rail: boxed widgets. */
export function RightSidebar() {
  return (
    <aside className="space-y-4">
      <section className="overflow-hidden rounded-xl border border-border bg-surface">
        <div className="border-b border-border bg-accent-soft px-4 py-3">
          <h2 className="font-bold">Give your agent AiStack</h2>
          <p className="mt-0.5 text-sm text-muted">One MCP server: search and install everything on this site from Claude Code, Cursor or Codex.</p>
        </div>
        <div className="space-y-2 p-4">
          <div className="flex items-center gap-1 rounded-lg border border-border bg-surface-2 py-1 pl-3 pr-1">
            <code className="min-w-0 flex-1 truncate font-mono text-xs">{withSite(MCP_URL_COMMAND)}</code>
            <CopyButton value={withSite(MCP_URL_COMMAND)} />
          </div>
          <Link href="/connect" className="block text-sm font-medium text-accent hover:underline">
            Setup for every client →
          </Link>
        </div>
      </section>

      <section className="rounded-xl border border-border bg-surface">
        <h2 className="border-b border-border px-4 py-3 font-bold">Popular tags</h2>
        <ul className="flex flex-wrap gap-1.5 p-4">
          {popularTags(18).map(({ tag, count }) => (
            <li key={tag} className="rounded-md bg-surface-2 px-2 py-1 text-[13px] text-muted">
              #{tag} <span className="text-subtle">{count}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-xl border border-border bg-surface">
        <h2 className="border-b border-border px-4 py-3 font-bold">Sources</h2>
        <ul className="divide-y divide-border">
          {sourceCounts().map(({ source, count }) => (
            <li key={source.id}>
              <Link href={`/sources#${source.id}`} className="flex items-center gap-3 px-4 py-2.5 hover:bg-surface-2">
                <SourceAvatar source={source.id} size="sm" />
                <span className="flex-1 text-sm">{source.name}</span>
                <span className="text-xs tabular-nums text-subtle">{count}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
