# AiStack

**The UI stack your AI agent can actually use.** A catalog of React components, copy-ready prompts, Claude skills and MCP servers, sorted into clear categories. Every item installs with one command, and agents can search and install everything through AiStack's own MCP server.

## What's inside

| Kind | Items | Categories |
|---|---|---|
| Components | 326 (10 AiStack originals with live previews, 75 affectUI, 241 React Bits) | Agent UI, AI Chat, Text Animations, Animations & Motion, Backgrounds, Interactive UI, Micro-interactions, Primitives, Inputs & Forms, Navigation & Menus, Overlays, Feedback & Status, Data Display, Blocks, Illustrations |
| Prompts | 16 | UI Generation, Landing Pages, Refactoring, Debugging, Code Review, Testing, Documentation, Accessibility |
| Claude Skills | 20 (4 AiStack, 15 Anthropic, 1 affectUI) | Frontend & Design, Development, Testing & QA, Documents & Files, Creative & Media, Writing & Comms, Skill Building |
| MCP Servers | 12 | UI Registries, Browser & Testing, Docs & Search, Dev Platforms, Databases, Design |

## Run it

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

Other scripts: `pnpm build`, `pnpm lint`, `pnpm typecheck`. Set `NEXT_PUBLIC_SITE_URL` to the public URL in production; install commands and the MCP URL are built from it.

Stack: Next.js 16 (App Router, Cache Components), React 19, TypeScript (strict), Tailwind CSS 4, lucide-react, Zod.

## For agents

- **MCP server**: `POST /api/mcp` (Streamable HTTP, JSON responses). Tools: `search`, `list_categories`, `list_resources`, `get_resource`, `get_install_command`, `get_prompt`.
  ```bash
  claude mcp add --transport http aistack https://<your-domain>/api/mcp
  ```
- **shadcn registry** for AiStack components: `npx shadcn@latest add https://<your-domain>/r/<name>.json`
- **llms.txt**: `/llms.txt` lists the whole catalog with install commands.
- **Raw skills**: `/raw/skills/<slug>` serves each AiStack SKILL.md.

## Project structure

```
src/
  content/            all catalog data: one file per kind, plus the taxonomy
    taxonomy.ts       kinds, categories and sources (edit this to add a category)
    components.ts     AiStack originals + React Bits + affectUI mapping
    prompts.ts        copy-ready prompts
    skills.ts         Claude skills
    mcp.ts            MCP servers
    data/*.json       upstream component lists (extracted from their repos)
  registry/aistack/   source of our own components (served by /r/<name>.json)
  registry/previews.tsx  live demos for those components
  app/                pages: /, /[kind], /[kind]/category/[category], /[kind]/[slug],
                      /categories, /connect, /sources, /api/mcp, /r, /raw, /llms.txt
  components/         site UI (header, sidebars, cards, browser, command palette)
  lib/mcp.ts          the MCP server
scripts/build-registry.mts  bundles registry sources into src/registry/generated.ts
```

## Adding content

- **Prompt**: add a `p({...})` entry to `src/content/prompts.ts`. `{{placeholders}}` are detected automatically.
- **Skill**: add an `own({...})` entry with its full `skillMd` to `src/content/skills.ts`.
- **MCP server**: add an `m({...})` entry to `src/content/mcp.ts` using `http(...)` or `stdio(...)`.
- **Our own component**: add `src/registry/aistack/<name>.tsx`, a demo in `src/registry/previews.tsx`, and an `own({...})` entry in `src/content/components.ts`. `pnpm dev`/`build` regenerate the registry.
- **New category**: add it to `KINDS` in `src/content/taxonomy.ts` first.

## Sources and licenses

AiStack is a catalog; items from other libraries stay theirs.

- **React Bits** ([repo](https://github.com/DavidHDev/react-bits)) is MIT + Commons Clause: free to use in apps, but the components may not be redistributed. AiStack only lists them, links to reactbits.dev and installs from React Bits' own registry. No React Bits code is copied here.
- **affectUI** ([repo](https://github.com/flohoeller/affectui)) free items are MIT. Installs come from affectui.com. Pro items are not listed.
- **Anthropic skills** ([repo](https://github.com/anthropics/skills)) are linked and installed from Anthropic's plugin marketplace.
- MCP servers link to their vendors' official pages.

AiStack's own components, prompts and skills are MIT.

## Known gaps

- Unknown URLs render the 404 page but return HTTP 200, because pages stream with Cache Components on.
- External components show a generated cover, not a screenshot; their live demo is one click away on the source site.
- MCP install commands and tool names for third-party servers were taken from their public docs and should be re-checked before launch.
