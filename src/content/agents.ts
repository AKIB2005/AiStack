import type { AgentResource } from "./types";
import { PACKS } from "./packs.generated";

interface PackAgent {
  slug: string;
  title: string;
  summary: string;
  category: string;
  tags: string[];
  featured?: boolean;
  content: string;
  tools?: string[];
  model?: string;
}

/** Subagents (src/content/data/agents/*.json). Installed as .claude/agents/<slug>.md. */
export const AGENTS: AgentResource[] = (PACKS.agents as PackAgent[]).map((x) => ({
  kind: "agents",
  source: "aistack",
  added: "2026-12-19",
  ...x,
  tags: x.tags ?? [],
}));

export const agentInstall = (slug: string) =>
  `mkdir -p .claude/agents && curl -fsSL {{SITE}}/raw/agents/${slug} -o .claude/agents/${slug}.md`;
