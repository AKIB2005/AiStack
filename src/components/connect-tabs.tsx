"use client";

import { ExternalLink } from "lucide-react";
import { useRef, useState } from "react";
import { CodeBlock } from "./code-block";
import { cn } from "@/lib/utils";

type Client = {
  id: string;
  name: string;
  blurb: string;
  steps: { text: React.ReactNode; code?: string; title?: string }[];
  oneClick?: { label: string; href: string };
};

function clients(url: string): Client[] {
  const cursorConfig = btoa(JSON.stringify({ url }));
  const vscodeConfig = encodeURIComponent(JSON.stringify({ name: "aistack", type: "http", url }));
  return [
    {
      id: "claude-code",
      name: "Claude Code",
      blurb: "One command in your terminal.",
      steps: [
        { text: "Add the server (use --scope user to make it available in every project):", code: `claude mcp add --transport http aistack ${url}`, title: "terminal" },
        { text: "Check that it is connected:", code: "claude mcp list", title: "terminal" },
      ],
    },
    {
      id: "cursor",
      name: "Cursor",
      blurb: "One click, or add it to mcp.json.",
      oneClick: { label: "Add to Cursor", href: `cursor://anysphere.cursor-deeplink/mcp/install?name=aistack&config=${cursorConfig}` },
      steps: [
        {
          text: (
            <>
              Or add this to <code className="font-mono">.cursor/mcp.json</code> in your project (or <code className="font-mono">~/.cursor/mcp.json</code> for all projects):
            </>
          ),
          code: JSON.stringify({ mcpServers: { aistack: { url } } }, null, 2),
          title: ".cursor/mcp.json",
        },
        { text: "Open Cursor Settings → MCP and make sure aistack is enabled." },
      ],
    },
    {
      id: "vscode",
      name: "VS Code",
      blurb: "Works with Copilot agent mode.",
      oneClick: { label: "Install in VS Code", href: `vscode:mcp/install?${vscodeConfig}` },
      steps: [
        {
          text: (
            <>
              Or add this to <code className="font-mono">.vscode/mcp.json</code>:
            </>
          ),
          code: JSON.stringify({ servers: { aistack: { type: "http", url } } }, null, 2),
          title: ".vscode/mcp.json",
        },
        { text: "Open the Chat view, switch to Agent mode, and pick aistack in the tools menu." },
      ],
    },
    {
      id: "windsurf",
      name: "Windsurf",
      blurb: "Add it to the MCP config.",
      steps: [
        {
          text: (
            <>
              Add this to <code className="font-mono">~/.codeium/windsurf/mcp_config.json</code>:
            </>
          ),
          code: JSON.stringify({ mcpServers: { aistack: { serverUrl: url } } }, null, 2),
          title: "mcp_config.json",
        },
        { text: "Open Cascade → MCP servers and press Refresh." },
      ],
    },
    {
      id: "claude-desktop",
      name: "Claude Desktop",
      blurb: "Add a custom connector.",
      steps: [
        { text: "Open Settings → Connectors → Add custom connector." },
        { text: "Name it AiStack and paste this URL:", code: url, title: "connector URL" },
        { text: "Turn it on in a chat from the tools menu." },
      ],
    },
    {
      id: "codex",
      name: "Codex",
      blurb: "Add it to config.toml.",
      steps: [
        {
          text: (
            <>
              Add this to <code className="font-mono">~/.codex/config.toml</code> (it uses a small bridge for HTTP servers):
            </>
          ),
          code: `[mcp_servers.aistack]\ncommand = "npx"\nargs = ["-y", "mcp-remote", "${url}"]`,
          title: "config.toml",
        },
        { text: "Restart Codex; the aistack tools appear in /mcp." },
      ],
    },
    {
      id: "other",
      name: "Other clients",
      blurb: "Any client that speaks MCP.",
      steps: [
        { text: "Clients with remote (Streamable HTTP) support: point them at this URL. No API key or headers needed.", code: url, title: "server URL" },
        {
          text: "Clients that only run local (stdio) servers: use the mcp-remote bridge.",
          code: JSON.stringify({ mcpServers: { aistack: { command: "npx", args: ["-y", "mcp-remote", url] } } }, null, 2),
          title: "mcp.json",
        },
      ],
    },
  ];
}

/** Per-client setup instructions, one tab each. */
export function ConnectTabs({ url }: { url: string }) {
  const list = clients(url);
  const [active, setActive] = useState(list[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function handleKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (index + 1) % list.length;
    else if (e.key === "ArrowLeft") next = (index - 1 + list.length) % list.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = list.length - 1;
    if (next === null) return;
    e.preventDefault();
    setActive(list[next].id);
    tabRefs.current[next]?.focus();
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div role="tablist" aria-label="Choose your client" className="flex flex-wrap gap-1 border-b border-line bg-surface-2/60 p-2">
        {list.map((c, i) => (
          <button
            key={c.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${c.id}`}
            tabIndex={active === c.id ? 0 : -1}
            aria-selected={active === c.id}
            aria-controls={`panel-${c.id}`}
            onClick={() => setActive(c.id)}
            onKeyDown={(e) => handleKeyDown(e, i)}
            className={cn(
              "h-9 rounded-lg px-3.5 text-sm font-medium transition",
              active === c.id ? "bg-surface text-fg shadow-sm ring-1 ring-line" : "text-dim hover:text-fg",
            )}
          >
            {c.name}
          </button>
        ))}
      </div>
      {list.map((c) => (
        <div key={c.id} role="tabpanel" id={`panel-${c.id}`} aria-labelledby={`tab-${c.id}`} hidden={active !== c.id} className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold">{c.name}</h3>
              <p className="text-sm text-dim">{c.blurb}</p>
            </div>
            {c.oneClick && (
              <a
                href={c.oneClick.href}
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-fg px-4 text-sm font-semibold text-bg transition hover:opacity-90"
              >
                {c.oneClick.label} <ExternalLink className="size-4" />
              </a>
            )}
          </div>
          <ol className="mt-5 space-y-5">
            {c.steps.map((s, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-soft text-xs font-bold text-brand">{i + 1}</span>
                <div className="min-w-0 flex-1 space-y-2.5 text-sm">
                  <p className="leading-6">{s.text}</p>
                  {s.code && <CodeBlock code={s.code} title={s.title} />}
                </div>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}
