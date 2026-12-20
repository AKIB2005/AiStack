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
      { id: "buttons", name: "Buttons", icon: "MousePointer", description: "Primary, animated, shiny, magnetic and playful buttons." },
      { id: "cards", name: "Cards", icon: "SquareStack", description: "Product, profile, pricing, tilt and glow cards." },
      { id: "loaders", name: "Loaders", icon: "Loader", description: "Spinners, skeletons and loading animations." },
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
      { id: "dev-tools", name: "Dev Tools & Simulators", icon: "Terminal", description: "Act as a terminal, interpreter, database, API or other dev tool." },
      { id: "data-ai", name: "Data & AI", icon: "BrainCircuit", description: "Data analysis, SQL, machine learning and prompt engineering." },
      { id: "writing", name: "Writing & Content", icon: "PenLine", description: "Articles, copy, editing, storytelling and social posts." },
      { id: "business", name: "Business & Marketing", icon: "Briefcase", description: "Strategy, marketing, sales, startups and finance." },
      { id: "education", name: "Education & Learning", icon: "School", description: "Tutors, explainers, quizzes and language learning." },
      { id: "career", name: "Career & Productivity", icon: "CalendarCheck", description: "Interviews, resumes, planning and personal productivity." },
      { id: "creative", name: "Creative & Fun", icon: "Sparkles", description: "Games, role-play, music, art and entertainment." },
      { id: "lifestyle", name: "Health & Lifestyle", icon: "Heart", description: "Fitness, food, travel, wellbeing and advice." },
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
      { id: "motion", name: "Motion & Video", icon: "Clapperboard", description: "Animation, motion design and video made with code." },
      { id: "frontend-design", name: "Frontend & Design", icon: "PenTool", description: "Visual design, UI building and component libraries." },
      { id: "development", name: "Development", icon: "Code", description: "Coding workflows, APIs, MCP servers and conventions." },
      { id: "testing-qa", name: "Testing & QA", icon: "ShieldCheck", description: "Browser testing, audits and review checklists." },
      { id: "documents", name: "Documents & Files", icon: "FileText", description: "Word, PDF, PowerPoint and Excel files." },
      { id: "creative", name: "Creative & Media", icon: "Brush", description: "Generative art, posters, GIFs and themes." },
      { id: "writing", name: "Writing & Comms", icon: "PenLine", description: "Docs, internal updates and structured writing." },
      { id: "workflow", name: "Workflow & Process", icon: "Workflow", description: "Planning, debugging, TDD, reviews and how work gets done." },
      { id: "devops", name: "DevOps & Cloud", icon: "Cloud", description: "Infrastructure, CI/CD, containers and cloud platforms." },
      { id: "security", name: "Security", icon: "Shield", description: "Threat modelling, audits and secure coding." },
      { id: "data", name: "Data & AI", icon: "BrainCircuit", description: "Data pipelines, analytics, ML and LLM apps." },
      { id: "business", name: "Business & Product", icon: "Briefcase", description: "Product, marketing, sales and operations." },
      { id: "meta", name: "Skill Building", icon: "Hammer", description: "Skills that help you write and test other skills." },
    ],
  },
  {
    id: "agents",
    name: "Subagents",
    singular: "Subagent",
    description:
      "Specialist agents for Claude Code and other tools: drop one file into .claude/agents and delegate work to it.",
    icon: "Bot",
    categories: [
      { id: "core-dev", name: "Core Development", icon: "Code", description: "Frontend, backend, full-stack, API and mobile developers." },
      { id: "languages", name: "Language Specialists", icon: "Braces", description: "Experts in one language or framework." },
      { id: "infrastructure", name: "Infrastructure & DevOps", icon: "Server", description: "Cloud, containers, CI/CD, SRE and databases." },
      { id: "quality-security", name: "Quality & Security", icon: "ShieldCheck", description: "Reviewers, testers, debuggers and security auditors." },
      { id: "data-ai", name: "Data & AI", icon: "BrainCircuit", description: "Data engineers, ML engineers and LLM specialists." },
      { id: "product-business", name: "Product & Business", icon: "Briefcase", description: "Product managers, analysts, marketing and sales." },
      { id: "docs-writing", name: "Docs & Writing", icon: "FileText", description: "Technical writers, documentation and content." },
      { id: "orchestration", name: "Orchestration & Meta", icon: "Workflow", description: "Agents that plan, route and coordinate other agents." },
    ],
  },
  {
    id: "rules",
    name: "Agent Rules",
    singular: "Rule",
    description:
      "Project instructions for coding agents: CLAUDE.md, AGENTS.md, Cursor rules and Copilot instructions, ready to drop in.",
    icon: "ScrollText",
    categories: [
      { id: "frontend", name: "Frontend", icon: "Palette", description: "React, Next.js, Vue, Svelte, Angular and CSS." },
      { id: "backend", name: "Backend & APIs", icon: "Server", description: "Node, Python, Go, Java, .NET, Ruby and PHP services." },
      { id: "mobile", name: "Mobile & Desktop", icon: "Smartphone", description: "iOS, Android, Flutter, React Native and desktop apps." },
      { id: "data-ai", name: "Data & AI", icon: "BrainCircuit", description: "Data science, ML, notebooks and LLM apps." },
      { id: "devops", name: "DevOps & Cloud", icon: "Cloud", description: "Infrastructure as code, containers and cloud." },
      { id: "testing-quality", name: "Testing & Quality", icon: "FlaskConical", description: "Testing, accessibility, security and performance." },
      { id: "languages", name: "Languages", icon: "Braces", description: "General rules for one programming language." },
      { id: "general", name: "General & Workflow", icon: "ScrollText", description: "Style, git, docs and how the agent should work." },
    ],
  },

  {
    id: "templates",
    name: "Templates",
    singular: "Template",
    description:
      "Complete website templates with a live preview and an AI-ready design export: design.md, CSS variables, tokens and a Tailwind config.",
    icon: "LayoutTemplate",
    categories: [
      { id: "saas", name: "SaaS & Startup", icon: "Rocket", description: "Landing pages for software products, launches and startups." },
      { id: "agency", name: "Agency & Business", icon: "Briefcase", description: "Studios, agencies, consultancies and company sites." },
      { id: "portfolio", name: "Portfolio & Personal", icon: "Palette", description: "Portfolios, resumes and personal sites." },
      { id: "app", name: "App & Product", icon: "Smartphone", description: "Mobile app promos and product showcase pages." },
      { id: "dashboard", name: "Dashboards & Admin", icon: "ChartBar", description: "Admin panels, analytics and back-office screens." },
      { id: "blog", name: "Blog, Docs & Events", icon: "BookOpen", description: "Blogs, documentation, events and coming-soon pages." },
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
