export type Kind = "components" | "prompts" | "skills" | "agents" | "rules" | "templates";

export type SourceId =
  | "aistack"
  | "anthropic"
  | "shadcn"
  | "community";


export interface Source {
  id: SourceId;
  name: string;
  url: string;
  repo?: string;
  license: string;
  /** True when we may show the item's source code on our pages. */
  redistributable: boolean;
  note: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  /** lucide icon name, resolved in components/icon.tsx */
  icon: string;
}

export interface KindInfo {
  id: Kind;
  name: string;
  singular: string;
  description: string;
  icon: string;
  categories: Category[];
}

/**
 * Where an imported item came from. Kept for our own records (attribution,
 * updates, license checks); never shown on the site. Absent for AiStack originals.
 */
export interface Origin {
  /** Upstream repository URL. */
  repo: string;
  /** File path inside the upstream repository. */
  path?: string | null;
  /** The item's name upstream, before any renaming. */
  name?: string | null;
  /** Upstream commit the item was imported from. */
  commit?: string | null;
  license: string;
  /** Upstream page for directory entries (e.g. an MCP server's repo). */
  url?: string;
  /** How confidently the import was matched to the upstream file. */
  match?: "high" | "medium" | "low";
}

interface Base {
  kind: Kind;
  slug: string;
  title: string;
  summary: string;
  category: string;
  tags: string[];
  source: SourceId;
  /** Where the item lives upstream. */
  url?: string;
  /** ISO date the item was added upstream or here. */
  added: string;
  featured?: boolean;
  origin?: Origin;
}

export interface ComponentResource extends Base {
  kind: "components";
  /** One command that adds the item to a project. */
  install: string;
  /** Other ways to install (variants, classic styles, jsrepo...). */
  altInstalls?: { label: string; command: string }[];
  /** Set for components we ship ourselves: key into the live preview map and registry. */
  localId?: string;
  /** Pure HTML/CSS elements (no React): rendered in an iframe and copied as markup. */
  html?: string;
  cssCode?: string;
  /** Extra CSS in shadcn registry format (keyframes, theme variables). */
  cssVars?: Record<string, Record<string, string>>;
  css?: Record<string, unknown>;
  dependencies?: string[];
  styling: "tailwind" | "css" | "inline";
}

export interface PromptResource extends Base {
  kind: "prompts";
  prompt: string;
  /** Placeholders like {{component}} that the user fills in. */
  variables: string[];
  worksWith: string[];
}

export interface SkillResource extends Base {
  kind: "skills";
  /** How to add the skill (plugin command or folder copy). */
  install: string;
  /** Full SKILL.md for skills we publish; omitted for upstream ones we only link to. */
  skillMd?: string;
  /** Other text files in the skill folder. */
  files?: { path: string; bytes?: number }[];
  author: string;
  /** Sample video showing the skill in use, served from /public (e.g. /skill-videos/<slug>.webm). */
  video?: string;
  /** Link to the skill's folder on GitHub, shown as its reference. */
  repoUrl?: string;
}

export interface AgentResource extends Base {
  kind: "agents";
  /** The full agent file: YAML frontmatter + system prompt. */
  content: string;
  tools?: string[];
  model?: string;
}

export interface RuleResource extends Base {
  kind: "rules";
  content: string;
  /** Where the file goes in a project, e.g. CLAUDE.md or .cursorrules. */
  filename: string;
}

/** The design language of a template, exported for AI tools (same shapes as common design-export formats). */
export interface DesignExport {
  /** design.md: a written spec an AI can follow (structure, colours, type, layout, depth, shapes, components). */
  prompt: string;
  /** :root { --x: ... } block. */
  cssVars: string;
  /** Design tokens as JSON text. */
  tokens: string;
  /** Tailwind theme extension (JS/TS config text). */
  tailwind: string;
}

export interface TemplateResource extends Base {
  kind: "templates";
  /** The page itself lives in template-files/<slug>.html (served by /preview/templates and /raw/templates). */
  bytes?: number;
  design?: DesignExport;
}

export type Resource = ComponentResource | PromptResource | SkillResource | AgentResource | RuleResource | TemplateResource;
