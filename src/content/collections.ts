import { ALL } from "./index";
import type { Kind, Resource } from "./types";

/**
 * Curated, task-shaped bundles for the Home page: "what do you want to build?"
 * rather than "which list do you want to browse?". Each pulls from one or more
 * kinds and categories, featured items first.
 */
export interface Collection {
  id: string;
  title: string;
  blurb: string;
  icon: string;
  picks: { kind: Kind; category?: string; tag?: string }[];
  /** Where "See all" goes. */
  href: string;
}

export const COLLECTIONS: Collection[] = [
  {
    id: "ai-chat",
    title: "Build an AI chat interface",
    blurb: "Composer, streaming answers, reasoning and tool calls: everything a chat UI needs.",
    icon: "MessagesSquare",
    picks: [{ kind: "components", category: "ai-chat" }],
    href: "/components/category/ai-chat",
  },
  {
    id: "agent-dashboard",
    title: "Ship an agent dashboard",
    blurb: "Runs, approvals, traces and status, so people can see and steer what agents do.",
    icon: "Bot",
    picks: [{ kind: "components", category: "agent-ui" }],
    href: "/components/category/agent-ui",
  },
  {
    id: "landing-page",
    title: "A landing page in an afternoon",
    blurb: "Hero text effects, backgrounds and ready-made sections that make a page feel alive.",
    icon: "Rocket",
    picks: [
      { kind: "components", category: "text-animations" },
      { kind: "components", category: "backgrounds" },
      { kind: "components", category: "blocks" },
    ],
    href: "/components/category/blocks",
  },
  {
    id: "claude-code",
    title: "Level up your coding agent",
    blurb: "Skills, subagents and project rules that make Claude Code and friends plan, test and review better.",
    icon: "GraduationCap",
    picks: [
      { kind: "skills", category: "workflow" },
      { kind: "agents", category: "quality-security" },
      { kind: "rules", category: "frontend" },
    ],
    href: "/skills/category/workflow",
  },
];

/** Up to `limit` items for a collection, alternating between its picks, featured first. */
export function collectionItems(c: Collection, limit = 8): Resource[] {
  const lists = c.picks.map((p) =>
    ALL.filter((r) => r.kind === p.kind && (!p.category || r.category === p.category) && (!p.tag || r.tags.includes(p.tag))).sort(
      (a, b) => Number(!!b.featured) - Number(!!a.featured),
    ),
  );
  const out: Resource[] = [];
  for (let i = 0; out.length < limit && lists.some((l) => l[i]); i++) {
    for (const l of lists) if (l[i] && out.length < limit) out.push(l[i]);
  }
  return out;
}
