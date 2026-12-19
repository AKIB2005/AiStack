import { slugify, humanize } from "@/lib/utils";
import type { ComponentResource } from "./types";
import reactBits from "./data/reactbits.json";
import affectUi from "./data/affectui.json";

/* ------------------------------------------------------------------ */
/* Our own components (src/registry/aistack). Code shown + served.     */
/* ------------------------------------------------------------------ */

const own = (c: Omit<ComponentResource, "kind" | "source" | "install" | "styling"> & { localId: string }): ComponentResource => ({
  kind: "components",
  source: "aistack",
  styling: "tailwind",
  install: `npx shadcn@latest add {{SITE}}/r/${c.localId}.json`,
  ...c,
});

const ORIGINALS: ComponentResource[] = [
  own({ slug: "thinking-dots", localId: "thinking-dots", title: "Thinking Dots", summary: "The 'model is thinking' indicator: three dots that rise in turn, with an optional label.", category: "ai-chat", tags: ["loader", "status", "chat"], added: "2026-12-19", featured: true }),
  own({ slug: "shimmer-text", localId: "shimmer-text", title: "Shimmer Text", summary: "A soft light sweep across text for 'Generating…' and 'Searching…' states. Pure CSS.", category: "ai-chat", tags: ["loader", "text", "css"], added: "2026-12-19" }),
  own({ slug: "streaming-text", localId: "streaming-text", title: "Streaming Text", summary: "Shows an answer the way a model streams it, a few characters at a time with a caret.", category: "ai-chat", tags: ["text", "chat", "typing"], added: "2026-12-19", featured: true }),
  own({ slug: "prompt-composer", localId: "prompt-composer", title: "Prompt Composer", summary: "Chat input that grows with its text, shows the model and sends on Enter.", category: "ai-chat", tags: ["input", "chat", "composer"], added: "2026-12-19", featured: true }),
  own({ slug: "token-meter", localId: "token-meter", title: "Token Meter", summary: "How a conversation uses the context window: one segmented bar with a legend.", category: "agent-ui", tags: ["meter", "context", "tokens"], added: "2026-12-19", featured: true }),
  own({ slug: "tool-call-row", localId: "tool-call-row", title: "Tool Call Row", summary: "One tool call in an agent run, with status, time and expandable arguments.", category: "agent-ui", tags: ["tools", "trace", "agent"], added: "2026-12-19" }),
  own({ slug: "approval-card", localId: "approval-card", title: "Approval Card", summary: "Human-in-the-loop gate: the agent asks, the person allows once, always, or denies.", category: "agent-ui", tags: ["approval", "permissions", "hitl"], added: "2026-12-19", featured: true }),
  own({ slug: "agent-status-badge", localId: "agent-status-badge", title: "Agent Status Badge", summary: "One pill for an agent's state, with a live dot while it runs or waits.", category: "agent-ui", tags: ["status", "badge", "agent"], added: "2026-12-19" }),
  own({ slug: "spotlight-card", localId: "spotlight-card", title: "Spotlight Card", summary: "A card with a soft light that follows the pointer, without re-rendering React.", category: "interactive", tags: ["card", "hover", "glow"], added: "2026-12-19" }),
  own({ slug: "gradient-border-button", localId: "gradient-border-button", title: "Gradient Border Button", summary: "A button with a slowly turning conic-gradient border. Pure CSS.", category: "micro-interactions", tags: ["button", "gradient", "css"], added: "2026-12-19" }),
];

/* ------------------------------------------------------------------ */
/* React Bits: listed and linked, installed from reactbits.dev.         */
/* ------------------------------------------------------------------ */

const RB_CATEGORY: Record<string, string> = {
  TextAnimations: "text-animations",
  Animations: "animations",
  Backgrounds: "backgrounds",
  Components: "interactive",
  Micro: "micro-interactions",
};

/** React Bits "Micro" items that are really agent or chat UI. */
const RB_OVERRIDE: Record<string, string> = {
  AgentRelay: "agent-ui",
  AgentGate: "agent-ui",
  ContextMeter: "agent-ui",
  LatticeLoader: "agent-ui",
  StatusMark: "agent-ui",
  CallChip: "agent-ui",
  ThoughtLine: "agent-ui",
  SignalOrb: "ai-chat",
  RewriteDiff: "ai-chat",
  SourceStack: "ai-chat",
  GhostComplete: "ai-chat",
  MentionDeck: "ai-chat",
  PromptBar: "ai-chat",
  VoicePill: "ai-chat",
  RefineFrame: "ai-chat",
};

const RB_TAG: Record<string, string> = {
  TextAnimations: "text-effect",
  Animations: "animation",
  Backgrounds: "background",
  Components: "interactive",
  Micro: "micro",
};

const RB_FEATURED = new Set(["SplitText", "Aurora", "Dock", "MagicBento", "PromptBar", "AgentGate", "ShinyText", "Silk"]);

interface RbItem { name: string; description: string; category: string; docsUrl: string; tags: string[]; added: string }

const REACT_BITS: ComponentResource[] = (reactBits as RbItem[]).map((c) => ({
  kind: "components",
  source: "react-bits",
  slug: slugify(c.name),
  title: humanize(c.name),
  summary: c.description,
  category: RB_OVERRIDE[c.name] ?? RB_CATEGORY[c.category] ?? "interactive",
  tags: c.tags.length ? c.tags : [RB_TAG[c.category] ?? "ui"],
  url: c.docsUrl,
  added: c.added,
  featured: RB_FEATURED.has(c.name),
  styling: "tailwind",
  install: `npx shadcn@latest add https://reactbits.dev/r/${c.name}-TS-TW.json`,
  altInstalls: [
    { label: "TypeScript + CSS", command: `npx shadcn@latest add https://reactbits.dev/r/${c.name}-TS-CSS.json` },
    { label: "JavaScript + Tailwind", command: `npx shadcn@latest add https://reactbits.dev/r/${c.name}-JS-TW.json` },
    { label: "jsrepo", command: `npx jsrepo@latest add https://reactbits.dev/r/${c.name}-TS-TW` },
  ],
}));

/* ------------------------------------------------------------------ */
/* affectUI free (MIT) items, installed from affectui.com.              */
/* ------------------------------------------------------------------ */

const AF_CATEGORY: Record<string, string> = {
  Avatar: "primitives", Badge: "primitives", Button: "primitives", Card: "primitives", "Icon Button": "primitives",
  Kbd: "primitives", Separator: "primitives", Skeleton: "feedback", Spinner: "feedback",
  Checkbox: "inputs-forms", "Color Picker": "inputs-forms", "Date Picker": "inputs-forms", "Form Field": "inputs-forms",
  "Number Input": "inputs-forms", "OTP Input": "inputs-forms", Rating: "inputs-forms", "Segmented Control": "inputs-forms",
  Select: "inputs-forms", Switch: "inputs-forms", "Tag Input": "inputs-forms", "Text Area": "inputs-forms",
  "Text Field": "inputs-forms", "Time Picker": "inputs-forms", "Toggle Group": "inputs-forms",
  Breadcrumb: "navigation", "Context Menu": "navigation", "Dropdown Menu": "navigation", "Filter Menu": "navigation",
  Pagination: "navigation", "Profile Menu": "navigation", "Tree View": "navigation",
  Dialog: "overlays", "Hover Card": "overlays", Popover: "overlays", Tooltip: "overlays",
  "Notification Stack": "feedback", "Progress Tracker": "feedback", "Empty State": "feedback",
  "Code Block": "data-display", "Change Summary": "data-display", "Comment Thread": "data-display",
  "Tips Panel": "data-display", "Scroll Area": "data-display", Resizable: "data-display",
  "Decision Inbox": "agent-ui", "Tool Call Card": "agent-ui", "Email Draft": "agent-ui", "Smart Recommendation": "agent-ui",
  "Thinking Loader": "ai-chat", "Message Actions": "ai-chat", "Reaction Bar": "ai-chat",
};

const AF_SECTION: Record<string, string> = { Blocks: "blocks", Illustrations: "illustrations", Motion: "animations" };
const AF_FEATURED = new Set(["Tool Call Card", "Decision Inbox", "Thinking Loader", "Agent Team", "Shimmer Loader"]);

interface AfItem { name: string; docsUrl: string; description: string; install: string; section: string }

const AFFECT_UI: ComponentResource[] = (affectUi as AfItem[]).map((c) => {
  const classic = c.install.endsWith("-clean.json") ? c.install.replace("-clean.json", ".json") : null;
  return {
    kind: "components",
    source: "affectui",
    slug: slugify(c.name),
    title: c.name,
    summary: c.description.replace(/\s*–\s*/g, ": "),
    category: AF_SECTION[c.section] ?? AF_CATEGORY[c.name] ?? "primitives",
    tags: c.section === "Components" ? ["zero-deps", "dark-mode"] : [c.section.toLowerCase(), "zero-deps"],
    url: c.docsUrl,
    added: "2026-06-01",
    featured: AF_FEATURED.has(c.name),
    styling: "inline",
    install: c.install,
    altInstalls: classic ? [{ label: "Classic style", command: classic }] : undefined,
  } satisfies ComponentResource;
});

/* ------------------------------------------------------------------ */

/** Slugs must be unique across sources; later duplicates get the source appended. */
function dedupe(items: ComponentResource[]): ComponentResource[] {
  const seen = new Set<string>();
  return items.map((item) => {
    let slug = item.slug;
    if (seen.has(slug)) slug = `${slug}-${item.source}`;
    seen.add(slug);
    return { ...item, slug };
  });
}

export const COMPONENTS: ComponentResource[] = dedupe([...ORIGINALS, ...AFFECT_UI, ...REACT_BITS]);
