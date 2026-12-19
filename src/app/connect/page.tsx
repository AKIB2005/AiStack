import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { CodeBlock } from "@/components/code-block";
import { SITE } from "@/lib/utils";

export const metadata: Metadata = { title: "Connect your agent", description: "Add the AiStack MCP server to Claude Code, Cursor, VS Code or any MCP client." };

export default function ConnectPage() {
  const url = `${SITE.url}/api/mcp`;
  const json = JSON.stringify({ mcpServers: { aistack: { type: "http", url } } }, null, 2);
  const tools = [
    ["search", "Find components, prompts, skills and MCP servers by keyword."],
    ["list_categories", "Every kind and category, with counts."],
    ["list_resources", "Everything in one kind or category."],
    ["get_resource", "Full details: summary, license, install command or prompt text."],
    ["get_install_command", "The exact command for a component, skill or MCP server."],
    ["get_prompt", "The full text of a prompt and its placeholders."],
  ];
  return (
    <PageShell>
      <div className="max-w-3xl space-y-4">
        <header className="rounded-xl border border-border bg-surface p-6">
          <h1 className="text-3xl font-black tracking-tight">Connect your agent</h1>
          <p className="mt-2 text-muted">
            AiStack runs an MCP server at <code className="font-mono text-fg">{url}</code>. Once it is connected, ask for what you need (“add an
            approval card to the deploy page”) and the agent searches this catalog and runs the right install command.
          </p>
        </header>

        <section className="rounded-xl border border-border bg-surface p-5">
          <h2 className="mb-3 font-bold">Claude Code</h2>
          <CodeBlock code={`claude mcp add --transport http aistack ${url}`} />
        </section>
        <section className="rounded-xl border border-border bg-surface p-5">
          <h2 className="mb-3 font-bold">Cursor, VS Code, Windsurf and other clients</h2>
          <p className="mb-3 text-sm text-muted">Add this to the client’s MCP config file (for Cursor: <code className="font-mono">.cursor/mcp.json</code>).</p>
          <CodeBlock code={json} title="mcp.json" />
        </section>
        <section className="rounded-xl border border-border bg-surface p-5">
          <h2 className="mb-3 font-bold">No MCP? Use llms.txt</h2>
          <p className="text-sm text-muted">
            Point any assistant at <a className="text-accent hover:underline" href="/llms.txt">{SITE.url}/llms.txt</a>: the whole catalog with
            install commands, as plain text.
          </p>
        </section>
        <section className="rounded-xl border border-border bg-surface p-5">
          <h2 className="mb-3 font-bold">Tools</h2>
          <dl className="divide-y divide-border text-sm">
            {tools.map(([name, desc]) => (
              <div key={name} className="flex flex-col gap-1 py-2 sm:flex-row sm:gap-4">
                <dt className="w-48 shrink-0 font-mono text-xs leading-5">{name}</dt>
                <dd className="text-muted">{desc}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="rounded-xl border border-border bg-surface p-5">
          <h2 className="mb-3 font-bold">Installing our components directly</h2>
          <p className="mb-3 text-sm text-muted">Every AiStack component is a shadcn registry item:</p>
          <CodeBlock code={`npx shadcn@latest add ${SITE.url}/r/thinking-dots.json`} />
        </section>
      </div>
    </PageShell>
  );
}
