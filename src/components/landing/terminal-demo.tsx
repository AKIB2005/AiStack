"use client";

import { useEffect, useState } from "react";

type Line = { kind: "cmd" | "user" | "tool" | "ok" | "dim"; text: string };

const SCRIPT: Line[] = [
  { kind: "cmd", text: "claude mcp add --transport http aistack https://aistack.dev/api/mcp" },
  { kind: "ok", text: "Added MCP server aistack" },
  { kind: "user", text: "Add an approval card to the deploy page, wired to our mutation." },
  { kind: "tool", text: 'aistack · search("approval card")' },
  { kind: "dim", text: "→ Approval Card · Agent UI · live preview" },
  { kind: "tool", text: 'aistack · get_install_command("components", "approval-card")' },
  { kind: "cmd", text: "npx shadcn@latest add https://aistack.dev/r/approval-card.json" },
  { kind: "ok", text: "Created components/ui/approval-card.tsx" },
  { kind: "ok", text: "Wired Allow / Deny to deployMutation in app/deploy/page.tsx" },
];

const COLORS: Record<Line["kind"], string> = {
  cmd: "text-emerald-300",
  user: "text-white",
  tool: "text-violet-300",
  ok: "text-sky-300",
  dim: "text-white/50",
};

const PREFIX: Record<Line["kind"], string> = { cmd: "$ ", user: "› ", tool: "⏺ ", ok: "✓ ", dim: "  " };

/** A looping transcript of an agent finding and installing a component over MCP. */
export function TerminalDemo() {
  const [shown, setShown] = useState(0);
  const [chars, setChars] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = window.setTimeout(() => {
        setShown(SCRIPT.length);
        setChars(0);
      }, 0);
      return () => window.clearTimeout(id);
    }
    const line = SCRIPT[shown];
    if (!line) {
      const id = window.setTimeout(() => {
        setShown(0);
        setChars(0);
      }, 3500);
      return () => window.clearTimeout(id);
    }
    const typed = line.kind === "cmd" || line.kind === "user";
    if (typed && chars < line.text.length) {
      const id = window.setTimeout(() => setChars((c) => c + 2), 22);
      return () => window.clearTimeout(id);
    }
    const id = window.setTimeout(() => {
      setShown((s) => s + 1);
      setChars(0);
    }, typed ? 380 : 650);
    return () => window.clearTimeout(id);
  }, [shown, chars]);

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d12] shadow-2xl shadow-violet-500/10">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-white/40">~/acme-app · claude</span>
      </div>
      <div className="min-h-[300px] space-y-2 p-5 font-mono text-[13px] leading-relaxed" aria-live="off">
        {SCRIPT.slice(0, shown + 1).map((l, i) => {
          if (i > shown) return null;
          const current = i === shown;
          const typed = l.kind === "cmd" || l.kind === "user";
          const text = current && typed ? l.text.slice(0, chars) : current ? "" : l.text;
          if (current && !typed) return null;
          return (
            <div key={i} className={COLORS[l.kind]}>
              <span className="select-none opacity-60">{PREFIX[l.kind]}</span>
              {text}
              {current && <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-white/70" />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
