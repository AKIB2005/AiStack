import type { Kind, KindInfo, Source, SourceId } from "./types";

/**
 * The whole site is organised by this file: four kinds of resource, each with
 * its own categories. Every resource belongs to exactly one category, and tags
 * cut across categories. Add a category here before using it in content.
 */
export const KINDS: KindInfo[] = [
  {
    id: "components",
    name: "Components",
    singular: "Component",
    description:
      "Copy-paste React components that install with one shadcn command, so your agent can add them for you.",
    icon: "Blocks",
    categories: [
      { id: "agent-ui", name: "Agent UI", icon: "Bot", description: "Runs, tool calls, approvals, traces and handoffs: the UI for what agents do." },
      { id: "ai-chat", name: "AI Chat", icon: "MessagesSquare", description: "Composers, thinking states, streamed answers and message actions." },
      { id: "text-animations", name: "Text Animations", icon: "Type", description: "Headings and copy that split, scramble, blur, type and reveal." },
      { id: "animations", name: "Animations & Motion", icon: "Sparkles", description: "Cursors, reveals, hover effects and motion wrappers." },
      { id: "backgrounds", name: "Backgrounds", icon: "Layers", description: "WebGL, canvas and CSS backgrounds for heroes and sections." },
      { id: "interactive", name: "Interactive UI", icon: "MousePointerClick", description: "Carousels, docks, menus, galleries and showpiece cards." },
      { id: "micro-interactions", name: "Micro-interactions", icon: "Zap", description: "Buttons, toggles and inputs with tactile, playful feedback." },
      { id: "primitives", name: "Primitives", icon: "Square", description: "Buttons, badges, avatars, cards and the other building blocks." },
      { id: "inputs-forms", name: "Inputs & Forms", icon: "TextCursorInput", description: "Fields, pickers, selects, switches and everything a form needs." },
      { id: "navigation", name: "Navigation & Menus", icon: "Menu", description: "Breadcrumbs, pagination, dropdowns, context menus and trees." },
      { id: "overlays", name: "Overlays", icon: "PanelTop", description: "Dialogs, popovers, tooltips and hover cards." },
      { id: "feedback", name: "Feedback & Status", icon: "BellRing", description: "Notifications, progress, empty states and loaders." },
      { id: "data-display", name: "Data Display", icon: "Table", description: "Code blocks, summaries, threads and layout helpers." },
      { id: "blocks", name: "Blocks", icon: "LayoutTemplate", description: "Whole landing-page sections, ready to drop in." },
      { id: "illustrations", name: "Illustrations", icon: "Image", description: "Animated product illustrations made of code, not images." },
    ],
  },
  {
    id: "prompts",
    name: "Prompts",
    singular: "Prompt",
    description:
      "Ready-to-copy prompts for coding agents. Fill in the {{variables}} and paste into Claude, Cursor, Codex or v0.",
    icon: "Terminal",
    categories: [
      { id: "ui-generation", name: "UI Generation", icon: "Palette", description: "Build screens and components that do not look templated." },
      { id: "landing-pages", name: "Landing Pages", icon: "Rocket", description: "Heroes, pricing, features and full marketing pages." },
      { id: "refactoring", name: "Refactoring", icon: "Wrench", description: "Clean up, split and modernise existing code safely." },
      { id: "debugging", name: "Debugging", icon: "Bug", description: "Find the cause before touching the code." },
      { id: "code-review", name: "Code Review", icon: "GitPullRequest", description: "Review diffs for bugs, risk and clarity." },
      { id: "testing", name: "Testing", icon: "FlaskConical", description: "Unit, integration and end-to-end tests that catch real bugs." },
      { id: "documentation", name: "Documentation", icon: "BookOpen", description: "READMEs, docs pages, comments and changelogs." },
      { id: "accessibility", name: "Accessibility", icon: "Accessibility", description: "Audit and fix keyboard, screen-reader and contrast issues." },
    ],
  },
  {
    id: "skills",
    name: "Claude Skills",
    singular: "Skill",
    description:
      "Folders of instructions, scripts and references that Claude loads when a task needs them.",
    icon: "GraduationCap",
    categories: [
      { id: "frontend-design", name: "Frontend & Design", icon: "PenTool", description: "Visual design, UI building and component libraries." },
      { id: "development", name: "Development", icon: "Code", description: "Coding workflows, APIs, MCP servers and conventions." },
      { id: "testing-qa", name: "Testing & QA", icon: "ShieldCheck", description: "Browser testing, audits and review checklists." },
      { id: "documents", name: "Documents & Files", icon: "FileText", description: "Word, PDF, PowerPoint and Excel files." },
      { id: "creative", name: "Creative & Media", icon: "Brush", description: "Generative art, posters, GIFs and themes." },
      { id: "writing", name: "Writing & Comms", icon: "PenLine", description: "Docs, internal updates and structured writing." },
      { id: "meta", name: "Skill Building", icon: "Hammer", description: "Skills that help you write and test other skills." },
    ],
  },
  {
    id: "mcp",
    name: "MCP Servers",
    singular: "MCP Server",
    description:
      "Model Context Protocol servers that give your agent tools: component registries, browsers, docs and databases.",
    icon: "Plug",
    categories: [
      { id: "ui-registries", name: "UI Registries", icon: "LibraryBig", description: "Find and install components straight from your agent." },
      { id: "browser", name: "Browser & Testing", icon: "Globe", description: "Let the agent open pages, click and take screenshots." },
      { id: "docs-search", name: "Docs & Search", icon: "Search", description: "Up-to-date library docs inside the context window." },
      { id: "dev-platforms", name: "Dev Platforms", icon: "Server", description: "GitHub, Vercel, Sentry and other services you ship with." },
      { id: "databases", name: "Databases", icon: "Database", description: "Query and manage Postgres and other data stores." },
      { id: "design", name: "Design", icon: "Frame", description: "Bring design files and tokens into code." },
    ],
  },
];

export const SOURCES: Record<SourceId, Source> = {
  aistack: {
    id: "aistack",
    name: "AiStack",
    url: "/",
    license: "MIT",
    redistributable: true,
    note: "Made for this site. Code is shown on the page and served from our registry.",
  },
  "react-bits": {
    id: "react-bits",
    name: "React Bits",
    url: "https://reactbits.dev",
    repo: "https://github.com/DavidHDev/react-bits",
    license: "MIT + Commons Clause",
    redistributable: false,
    note: "Free to use in your apps, but the components may not be redistributed. We link to React Bits and install from its own registry.",
  },
  affectui: {
    id: "affectui",
    name: "affectUI",
    url: "https://www.affectui.com",
    repo: "https://github.com/flohoeller/affectui",
    license: "MIT (free items)",
    redistributable: true,
    note: "The 75 free items are MIT. Installs come straight from the affectUI registry. Pro items are not listed.",
  },
  anthropic: {
    id: "anthropic",
    name: "Anthropic",
    url: "https://github.com/anthropics/skills",
    repo: "https://github.com/anthropics/skills",
    license: "See each skill's LICENSE.txt",
    redistributable: false,
    note: "Official example skills. We link to them; install them from Anthropic's repository.",
  },
  shadcn: {
    id: "shadcn",
    name: "shadcn/ui",
    url: "https://ui.shadcn.com",
    repo: "https://github.com/shadcn-ui/ui",
    license: "MIT",
    redistributable: true,
    note: "The registry format and CLI almost every component here installs through.",
  },
  community: {
    id: "community",
    name: "Community",
    url: "https://github.com/modelcontextprotocol",
    license: "Varies",
    redistributable: false,
    note: "Public MCP servers maintained by their vendors. Links go to the official pages.",
  },
};

export function getKind(id: string): KindInfo | undefined {
  return KINDS.find((k) => k.id === id);
}

export function getCategory(kind: Kind, id: string) {
  return getKind(kind)?.categories.find((c) => c.id === id);
}

export const KIND_IDS = KINDS.map((k) => k.id);
