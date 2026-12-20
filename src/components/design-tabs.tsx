"use client";

import { ExternalLink } from "lucide-react";
import { useState } from "react";
import type { DesignExport } from "@/content/types";
import { cn } from "@/lib/utils";
import { CodeBlock } from "./code-block";
import { CopyButton } from "./copy-button";

const TABS = [
  ["prompt", "Design prompt", "design.md"],
  ["cssVars", "CSS variables", "tokens.css"],
  ["tokens", "Tokens JSON", "tokens.json"],
  ["tailwind", "Tailwind", "tailwind.config.js"],
] as const;

/** A template's design language in the formats AI tools and codebases use. */
export function DesignTabs({ design, title }: { design: DesignExport; title: string }) {
  const [tab, setTab] = useState<(typeof TABS)[number][0]>("prompt");
  const [, label, file] = TABS.find((t) => t[0] === tab)!;
  const value = design[tab];
  const short = design.prompt.length < 7000;
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label={`${title} design export`} className="flex flex-wrap gap-1 rounded-xl border border-line bg-surface-2 p-1">
          {TABS.map(([id, name]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={cn("rounded-lg px-3 py-1.5 text-sm font-medium transition", tab === id ? "bg-surface text-fg shadow-sm" : "text-dim hover:text-fg")}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <CopyButton value={value} label={`Copy ${label.toLowerCase()}`} className="h-9 rounded-lg bg-brand px-3 text-sm font-semibold text-white hover:bg-brand hover:text-white hover:opacity-90" />
          {tab === "prompt" && short && (
            <>
              <a href={`https://claude.ai/new?q=${encodeURIComponent(design.prompt)}`} target="_blank" rel="noreferrer" className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-sm font-semibold hover:border-brand hover:text-brand">
                Open in Claude <ExternalLink className="size-3.5" />
              </a>
              <a href={`https://chatgpt.com/?q=${encodeURIComponent(design.prompt)}`} target="_blank" rel="noreferrer" className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-sm font-semibold hover:border-brand hover:text-brand">
                Open in ChatGPT <ExternalLink className="size-3.5" />
              </a>
            </>
          )}
        </div>
      </div>
      <div className="mt-3">
        <CodeBlock code={value} title={file} wrap={tab === "prompt"} maxHeight={560} />
      </div>
    </div>
  );
}
