# Importing content into AiStack

AiStack hosts every item itself under its own name. Sources must have a license
that allows copying and modifying (MIT, Apache-2.0, BSD, ISC, CC0, CC-BY). Each
import is a **pack** with a short neutral id (e.g. `fx`, `chat`). Never use the
upstream project's name in anything a visitor can see: titles, summaries, tags,
docs, demo text, code comments (except the license header below), prompt or
agent text. Replace upstream brand references with "AiStack" or remove them.

Category ids for every kind are defined in `src/content/taxonomy.ts`. Use only
those ids. Pick the single best category per item.

## Files a pack writes (only these; never edit shared files)

| What | Where |
|---|---|
| Item data | `src/content/data/<kind>/<pack>.json` (kind = components, prompts, rules, agents, skills, mcp) |
| Component source | `src/registry/aistack/<pack>/<slug>.tsx` (plus helper files the component needs, same folder) |
| Component demo | `src/registry/demos/<pack>/<slug>.tsx`, `"use client"`, **default export** a component that renders the demo |
| Component docs (optional) | `src/content/docs/<slug>.md`, starting with `### When to use` style sections, no H1 |
| License | `third-party/<pack>.LICENSE.txt`: first line `Source: <repo URL>`, then the upstream license text verbatim |

Slugs are kebab-case and **unique within a kind across all packs**. Before
using one, check `src/registry/aistack/**`, `src/content/data/<kind>/*.json`
and `src/content/*.ts`. If taken, add a descriptive word (`marquee-vertical`),
never the upstream name.

## Component source rules

- Start every copied file with:
  `/* Copyright (c) <year> <holder>. <License name>. Modified for AiStack. See THIRD_PARTY_NOTICES.md */`
  (put it before `"use client"`; comments may precede the directive).
- Imports:
  - `@/lib/utils` exports `cn` (clsx + tailwind-merge).
  - shadcn/ui base components exist at `@/components/ui/<name>` (button, card, input, textarea, tooltip, avatar, dialog, dropdown-menu, popover, tabs, badge, scroll-area, collapsible, hover-card, select, separator, skeleton, switch, accordion, ...). Rewrite upstream `@/components/ui/x` or `@/registry/.../ui/x` to these.
  - Another component of the same pack: `@/registry/aistack/<pack>/<slug>`.
  - Installed npm packages you may use: react, motion (`motion/react`), lucide-react, class-variance-authority, radix-ui and `@radix-ui/react-*` (slot, icons, accordion, dialog, dropdown-menu, tooltip, popover), react-use-measure, canvas-confetti, cobe, rough-notation, use-stick-to-bottom, react-markdown, remark-gfm, remark-breaks, shiki, marked, next-themes, @phosphor-icons/react, @headlessui/react, sonner, vaul, cmdk, embla-carousel-react, recharts, input-otp, react-day-picker, zod, @hugeicons/core-free-icons, ai, streamdown (+ @streamdown/code, @streamdown/math, @streamdown/mermaid), @xyflow/react, @radix-ui/react-use-controllable-state, react-jsx-parser, @remixicon/react, tailwind-variants, date-fns, @radix-ui/react-{radio-group,label,toggle-group,tabs,select,switch,checkbox,slider,scroll-area,avatar,hover-card,collapsible}, @tanstack/react-table, @base-ui/react, @dnd-kit/{core,sortable,utilities}. **Do not run pnpm/npm install.** Skip a component that needs anything else, and list it in your report.
  - `next/link` and `next/image` are fine.
- Tailwind CSS v4 utility classes and the shadcn theme tokens (`bg-background`, `text-foreground`, `text-muted-foreground`, `bg-primary`, `border-border`, ...) are available.
- Custom keyframes/animation utilities: put them on the item in the pack JSON as `cssVars` and `css` in the shadcn registry-item format, e.g.
  ```json
  "cssVars": { "theme": { "animate-marquee": "marquee var(--duration) infinite linear" } },
  "css": { "@keyframes marquee": { "from": { "transform": "translateX(0)" }, "to": { "transform": "translateX(calc(-100% - var(--gap)))" } } }
  ```
  The build turns these into real CSS for previews and serves them with the registry item.

## Item JSON shapes

All kinds: `slug`, `title`, `summary` (one or two plain sentences), `category`, `tags` (2–5 short lowercase words), optional `featured: true` (at most ~5 per pack, the best ones), and **`origin`** (required for every imported item, never shown on the site): `{ "repo": "https://github.com/owner/name", "path": "path/of/the/upstream/file", "name": "upstream name before renaming", "commit": "<git rev-parse HEAD of the clone>", "license": "MIT" }`.

- **components**: `+ cssVars?, css?`. For pure HTML/CSS snippets instead: `+ html, cssCode` (no .tsx, no demo file; the page renders them in an iframe).
- **prompts**: `+ prompt` (full text; placeholders as `{{name}}`).
- Existing data is in `src/content/data/<kind>/*.json`; read them to avoid duplicating items that are already on the site (same name or same purpose).
- **rules**: `+ content` (full markdown), `filename` (`CLAUDE.md`, `AGENTS.md`, `.cursorrules`, `.github/copilot-instructions.md`, or `.cursor/rules/<x>.mdc`).
- **agents**: `+ content` (the full agent file, YAML frontmatter with `name` and `description` + body), `tools?` (string[]), `model?`.
- **skills**: `+ skillMd` (full SKILL.md with frontmatter), `files?` (`[{ "path": "scripts/x.py", "content": "..." }]`, text files only, keep under ~10 files and ~200 KB total).
- **mcp**: `+ url` (official homepage or repo), `transport` (`http` | `stdio`), and either `httpUrl` (remote) or `command` + `args` (local), optional `env` (names only, no values), `tools?`.

Keep JSON valid (`node -e "JSON.parse(require('fs').readFileSync(f))"`).

## Checking your work

- `cd /home/user/aistack && npx tsc --noEmit -p . 2>&1 | grep -E "registry/(aistack|demos)/<pack>"` must print nothing.
- `npx eslint src/registry/aistack/<pack> src/registry/demos/<pack>` must report no errors (warnings are fine).
- Demos: realistic, short content; no external image URLs (use inline SVG, gradients, initials or data URIs); fit within about 560×380 px; interactive where the component is.
