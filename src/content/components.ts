import type { ComponentResource, Origin } from "./types";
import uiKit from "./data/ui-kit.json";
import { PACKS } from "./packs.generated";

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
/* AiStack UI kit: self-contained components, blocks, illustrations    */
/* and motion, each one file with its styles inside.                   */
/* ------------------------------------------------------------------ */

const KIT_CATEGORY: Record<string, string> = {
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

const KIT_SECTION: Record<string, string> = { Blocks: "blocks", Illustrations: "illustrations", Motion: "animations" };
const KIT_FEATURED = new Set(["Tool Call Card", "Decision Inbox", "Thinking Loader", "Agent Team", "Shimmer Loader", "Email Draft"]);

interface KitItem { name: string; slug: string; description: string; section: string; classic: boolean; origin?: Origin }

const UI_KIT: ComponentResource[] = (uiKit as KitItem[]).map((c) => ({
  kind: "components",
  source: "aistack",
  slug: c.slug,
  localId: c.slug,
  title: c.name,
  summary: c.description.replace(/\s*–\s*/g, ": "),
  category: KIT_SECTION[c.section] ?? KIT_CATEGORY[c.name] ?? "primitives",
  tags: c.section === "Components" ? ["zero-deps", "dark-mode"] : [c.section.toLowerCase(), "zero-deps"],
  added: "2026-12-19",
  featured: KIT_FEATURED.has(c.name),
  origin: c.origin,
  styling: "inline",
  install: `npx shadcn@latest add {{SITE}}/r/${c.slug}.json`,
  altInstalls: c.classic ? [{ label: "Classic style", command: `npx shadcn@latest add {{SITE}}/r/${c.slug}-classic.json` }] : undefined,
}));

/* ------------------------------------------------------------------ */

/* Imported packs (src/content/data/components/*.json): React components with
   sources in src/registry/aistack/<pack>/, or pure HTML/CSS elements. */

interface PackComponent {
  slug: string;
  title: string;
  summary: string;
  category: string;
  tags: string[];
  featured?: boolean;
  html?: string;
  cssCode?: string;
  cssVars?: Record<string, Record<string, string>>;
  css?: Record<string, unknown>;
  origin?: Origin;
}

const PACK_COMPONENTS: ComponentResource[] = (PACKS.components as PackComponent[]).map((c) => ({
  kind: "components",
  source: "aistack",
  slug: c.slug,
  title: c.title,
  summary: c.summary,
  category: c.category,
  tags: c.tags ?? [],
  featured: c.featured,
  origin: c.origin,
  added: "2026-12-19",
  ...(c.html != null
    ? { styling: "css" as const, html: c.html, cssCode: c.cssCode ?? "", install: "" }
    : {
        styling: "tailwind" as const,
        localId: c.slug,
        cssVars: c.cssVars,
        css: c.css,
        install: `npx shadcn@latest add {{SITE}}/r/${c.slug}.json`,
      }),
}));

/** Slugs must be unique across sources; later duplicates get the source appended. */
function dedupe(items: ComponentResource[]): ComponentResource[] {
  const seen = new Set<string>();
  return items.map((item) => {
    let slug = item.slug;
    for (let n = 2; seen.has(slug); n++) slug = `${item.slug}-${n}`;
    seen.add(slug);
    return { ...item, slug };
  });
}

export const COMPONENTS: ComponentResource[] = dedupe([...ORIGINALS, ...UI_KIT, ...PACK_COMPONENTS]);
