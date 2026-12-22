import type { Origin, SkillResource } from "./types";
import { PACKS } from "./packs.generated";
import { LINKED_SKILLS } from "./linked-skills";
import { repoInstall } from "./skills-repo";

/* ------------------------------------------------------------------ */
/* Anthropic's example skills: linked, installed from their repo.      */
/* ------------------------------------------------------------------ */

const DOC_PLUGIN = "/plugin marketplace add anthropics/skills\n/plugin install document-skills@anthropic-agent-skills";
const EX_PLUGIN = "/plugin marketplace add anthropics/skills\n/plugin install example-skills@anthropic-agent-skills";

const anthropic = (
  name: string,
  title: string,
  summary: string,
  category: string,
  tags: string[],
  plugin: "docs" | "examples",
  featured = false,
): SkillResource => ({
  kind: "skills",
  source: "anthropic",
  author: "Anthropic",
  slug: name,
  title,
  summary,
  category,
  tags,
  featured,
  added: "2026-10-01",
  url: `https://github.com/anthropics/skills/tree/main/skills/${name}`,
  install: plugin === "docs" ? DOC_PLUGIN : EX_PLUGIN,
});

const ANTHROPIC: SkillResource[] = [
  anthropic("frontend-design", "Frontend Design", "Guidance for distinctive, intentional visual design when building or reshaping UI: aesthetic direction, typography and choices that don't read as templated.", "frontend-design", ["design", "ui", "typography"], "examples", true),
  anthropic("web-artifacts-builder", "Web Artifacts Builder", "Build elaborate multi-component claude.ai HTML artifacts with React, Tailwind CSS and shadcn/ui.", "frontend-design", ["react", "artifacts", "shadcn"], "examples"),
  anthropic("theme-factory", "Theme Factory", "Style slides, docs, reports and landing pages with one of ten preset themes, or generate a new one.", "frontend-design", ["themes", "colors", "fonts"], "examples"),
  anthropic("mcp-builder", "MCP Builder", "Guide for creating high-quality MCP servers in Python (FastMCP) or TypeScript that wrap external APIs as well-designed tools.", "development", ["mcp", "api", "typescript"], "examples", true),
  anthropic("webapp-testing", "Web App Testing", "Test local web apps with Playwright: verify behaviour, debug UI, capture screenshots and read browser logs.", "testing-qa", ["playwright", "e2e", "screenshots"], "examples", true),
  anthropic("docx", "Word Documents", "Create, read and edit .docx files, including tracked changes, comments and templates.", "documents", ["word", "docx"], "docs"),
  anthropic("pdf", "PDF", "Read, merge, split, fill forms, watermark and OCR PDF files.", "documents", ["pdf", "forms", "ocr"], "docs"),
  anthropic("pptx", "PowerPoint", "Create, read and edit slide decks, layouts, templates and speaker notes.", "documents", ["slides", "pptx"], "docs"),
  anthropic("xlsx", "Excel", "Open, clean, compute and chart spreadsheets, and convert between tabular formats.", "documents", ["excel", "csv", "spreadsheets"], "docs"),
  anthropic("algorithmic-art", "Algorithmic Art", "Generative art with p5.js: seeded randomness, flow fields and particle systems.", "creative", ["p5js", "generative"], "examples"),
  anthropic("canvas-design", "Canvas Design", "Posters and static visual pieces as PNG or PDF, guided by a written design philosophy.", "creative", ["poster", "visual"], "examples"),
  anthropic("slack-gif-creator", "Slack GIF Creator", "Animated GIFs that fit Slack's size limits, with validation tools.", "creative", ["gif", "animation", "slack"], "examples"),
  anthropic("doc-coauthoring", "Doc Co-authoring", "A structured workflow for writing specs, proposals and decision docs together.", "writing", ["specs", "proposals"], "examples"),
  anthropic("internal-comms", "Internal Comms", "Status reports, leadership updates, newsletters and FAQs in your company's formats.", "writing", ["updates", "reports"], "examples"),
  anthropic("skill-creator", "Skill Creator", "Create, edit, evaluate and benchmark skills, and tune their descriptions so they trigger.", "meta", ["skills", "evals"], "examples", true),
];

/* ------------------------------------------------------------------ */
/* Our own sample skills: full SKILL.md shown and downloadable.          */
/* ------------------------------------------------------------------ */

const own = (x: Omit<SkillResource, "kind" | "source" | "author" | "install">): SkillResource => ({
  kind: "skills",
  source: "aistack",
  author: "AiStack",
  install: repoInstall(x.slug) ?? `mkdir -p .claude/skills/${x.slug} && curl -fsSL {{SITE}}/raw/skills/${x.slug} -o .claude/skills/${x.slug}/SKILL.md`,
  ...x,
});

const OWN: SkillResource[] = [
  own({
    slug: "registry-component-installer",
    title: "Registry Component Installer",
    summary: "Installs components from shadcn-compatible registries (AiStack, shadcn/ui) and wires them into the app without guessing props.",
    category: "frontend-design",
    tags: ["shadcn", "registry", "components"],
    added: "2026-12-19",
    featured: true,
    skillMd: `---
name: registry-component-installer
description: Install UI components from shadcn-compatible registries (AiStack, shadcn/ui) and wire them into the app. Use when the user asks to add a component by name or registry URL, or says "add a loader / approval card / animated background from AiStack".
---

# Registry Component Installer

## Workflow
1. **Find** the component. If the user gave only a name, call the AiStack MCP tool \`search\` (or open {{SITE}}/llms.txt) and pick the best match. Confirm the choice in one line.
2. **Check the project**: there must be a \`components.json\`. If not, run \`npx shadcn@latest init\` and accept the defaults.
3. **Install** with the item's exact command, e.g. \`npx shadcn@latest add <registry-url>\`. Never copy code from a page by hand when a registry command exists.
4. **Read the installed file** and list its props before using it. Never guess a prop.
5. **Wire it** into the screen with real state. No hard-coded demo data left behind.
6. **Verify**: run the type checker and lint; fix what you broke.

## Rules
- Respect licenses: check an item's license before copying it into a component library you publish.
- Keep the component's file as installed; adapt it through props and tokens first.
- If an install adds dependencies, tell the user which ones.
`,
  }),
  own({
    slug: "ui-polish-pass",
    title: "UI Polish Pass",
    summary: "A checklist-driven pass that makes a screen feel finished: states, spacing, motion, focus and copy.",
    category: "frontend-design",
    tags: ["polish", "checklist", "states"],
    added: "2026-12-19",
    featured: true,
    skillMd: `---
name: ui-polish-pass
description: Make an existing screen or component feel finished. Use when the user says "polish", "make it feel better", "clean up the UI", or before shipping a new screen.
---

# UI Polish Pass

Go through every section below for the target screen. Fix issues as you go, then report a short list of what changed.

## States
- [ ] Empty, loading, error and long-content states exist and look intentional.
- [ ] Buttons show pending state and cannot be double-submitted.

## Layout
- [ ] Spacing uses the project's scale only; no one-off pixel values.
- [ ] Text never touches container edges on a 320px-wide screen.
- [ ] Alignment: every column of content shares a left edge.

## Type & colour
- [ ] At most 3 font sizes per card; headings use the type scale.
- [ ] Contrast passes AA in light and dark mode.

## Motion
- [ ] Transitions are 150–250ms, ease-out for entering, ease-in for leaving.
- [ ] Everything respects prefers-reduced-motion.

## Interaction
- [ ] Visible focus ring on every interactive element.
- [ ] Hover, active and disabled styles on every button.
- [ ] Click targets are at least 40×40px on touch.

## Copy
- [ ] Buttons say what they do ("Save changes", not "Submit").
- [ ] Error messages say what happened and what to do next.
`,
  }),
  own({
    slug: "conventional-commits",
    title: "Conventional Commits",
    summary: "Writes small, well-scoped commits with Conventional Commit messages from the staged diff.",
    category: "development",
    tags: ["git", "commits", "workflow"],
    added: "2026-12-19",
    skillMd: `---
name: conventional-commits
description: Write commit messages in Conventional Commits format and split work into small commits. Use when the user asks to commit, write a commit message, or clean up commits.
---

# Conventional Commits

## Format
\`\`\`
<type>(<scope>): <summary in imperative mood, max 72 chars>

<body: why the change was needed, wrapped at 72 chars>
\`\`\`
Types: feat, fix, docs, style, refactor, perf, test, build, ci, chore.

## Workflow
1. Run \`git diff --staged\`. If nothing is staged, look at \`git status\` and ask what to include.
2. If the diff mixes unrelated changes, propose splitting it, one commit per concern.
3. Scope = the feature or folder touched (\`auth\`, \`ui\`, \`api\`).
4. The body explains *why*, never repeats the diff.
5. Breaking changes: add \`!\` after the type and a \`BREAKING CHANGE:\` footer.

## Never
- Commit secrets, .env files or build output.
- Use vague summaries like "update stuff" or "fix bug".
`,
  }),
  own({
    slug: "accessibility-reviewer",
    title: "Accessibility Reviewer",
    summary: "Reviews React UI against WCAG 2.2 AA and fixes keyboard, semantics, contrast and motion issues.",
    category: "testing-qa",
    tags: ["a11y", "wcag", "review"],
    added: "2026-12-19",
    skillMd: `---
name: accessibility-reviewer
description: Review and fix accessibility in React/HTML UI against WCAG 2.2 AA. Use when the user asks for an a11y audit, mentions screen readers, keyboard navigation, contrast or ARIA, or before releasing a new component.
---

# Accessibility Reviewer

## Check, in this order
1. **Keyboard**: Tab through everything. Order matches reading order, focus is always visible, no traps, Escape closes overlays.
2. **Semantics**: native elements first (\`button\`, \`a\`, \`label\`, \`dialog\`). One \`h1\`, headings in order, landmarks present.
3. **Names**: every control has an accessible name; icon-only buttons have \`aria-label\`.
4. **Live updates**: async results, toasts and streaming text announce through \`aria-live\` or \`role="status"\`.
5. **Contrast**: 4.5:1 for text, 3:1 for large text and UI parts, in both themes.
6. **Motion**: animations stop or simplify under \`prefers-reduced-motion\`.

## Report
List findings as \`file:line — issue — fix\`, highest impact first. Fix the ones that need no design decision; ask about the rest.
`,
  }),
];

interface PackSkill {
  slug: string;
  title: string;
  summary: string;
  category: string;
  tags: string[];
  featured?: boolean;
  origin: Origin;
}

/** Shell commands that download a skill folder from this site into .claude/skills. */
export function skillInstall(slug: string, files: { path: string }[] = []): string {
  const dirs = [...new Set(files.map((f) => f.path.split("/").slice(0, -1).join("/")).filter(Boolean))];
  return [
    `mkdir -p ${[`.claude/skills/${slug}`, ...dirs.map((d) => `.claude/skills/${slug}/${d}`)].join(" ")}`,
    `curl -fsSL {{SITE}}/raw/skills/${slug} -o .claude/skills/${slug}/SKILL.md`,
    ...files.map((f) => `curl -fsSL {{SITE}}/raw/skills/${slug}/${f.path} -o .claude/skills/${slug}/${f.path}`),
  ].join("\n");
}

/** Folder link at the repo's current version (skills are installed from HEAD). */
function headUrl(o: Origin): string {
  const repo = (o.repo ?? "").replace(/\.git$/, "").replace(/\/$/, "");
  const dir = (o.path ?? "").replace(/\/?SKILL\.md$/i, "");
  return dir ? `${repo}/tree/HEAD/${dir}` : repo;
}

/** Imported skills: listed by link, installed straight from their GitHub repo. */
const PACK_SKILLS: SkillResource[] = (PACKS.skills as PackSkill[]).map((x) => {
  const repo = (x.origin.repo ?? "").replace(/\.git$/, "").replace(/\/$/, "");
  const url = headUrl(x.origin);
  return {
    kind: "skills",
    source: "community",
    author: "Community",
    added: "2026-12-19",
    slug: x.slug,
    title: x.title,
    summary: x.summary,
    category: x.category,
    tags: x.tags ?? [],
    featured: x.featured,
    origin: x.origin,
    url,
    repoUrl: url,
    install: repoInstall(x.slug) ?? `npx skills add ${repo} --skill ${x.origin.name ?? x.slug}`,
  };
});

const HOSTED = new Set([...OWN, ...PACK_SKILLS].map((x) => x.slug));
const LINKED = LINKED_SKILLS.filter((x) => !HOSTED.has(x.slug));

/** Link-only entries are dropped once we host a skill under the same slug. */
export const SKILLS: SkillResource[] = [...OWN, ...PACK_SKILLS, ...LINKED, ...ANTHROPIC.filter((x) => !HOSTED.has(x.slug))];
