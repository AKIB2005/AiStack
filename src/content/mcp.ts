import type { McpResource, Origin, SourceId } from "./types";
import { PACKS } from "./packs.generated";

const http = (name: string, url: string) => ({
  transport: "http" as const,
  claudeCommand: `claude mcp add --transport http ${name} ${url}`,
  jsonConfig: JSON.stringify({ mcpServers: { [name]: { type: "http", url } } }, null, 2),
});

const stdio = (name: string, args: string[]) => ({
  transport: "stdio" as const,
  claudeCommand: `claude mcp add ${name} -- npx ${args.join(" ")}`,
  jsonConfig: JSON.stringify({ mcpServers: { [name]: { command: "npx", args } } }, null, 2),
});

type Entry = Omit<McpResource, "kind" | "transport" | "claudeCommand" | "jsonConfig"> & ReturnType<typeof http | typeof stdio>;
const m = (x: Entry): McpResource => ({ kind: "mcp", ...x });
const community: SourceId = "community";

const CURATED: McpResource[] = [
  m({
    slug: "aistack",
    title: "AiStack MCP",
    summary: "This site as an MCP server: search every component, prompt, skill and MCP server here, and get exact install commands.",
    category: "ui-registries",
    tags: ["components", "prompts", "skills", "search"],
    source: "aistack",
    added: "2026-12-19",
    featured: true,
    url: "/connect",
    tools: ["search", "list_categories", "get_resource", "get_install_command", "get_prompt"],
    ...http("aistack", "{{SITE}}/api/mcp"),
  }),
  m({
    slug: "shadcn",
    title: "shadcn/ui MCP",
    summary: "Browse, search and install items from any shadcn-compatible registry, including AiStack, by asking your agent.",
    category: "ui-registries",
    tags: ["shadcn", "registry", "install"],
    source: "shadcn",
    added: "2026-06-01",
    featured: true,
    url: "https://ui.shadcn.com/docs/mcp",
    tools: ["search_items_in_registries", "view_items_in_registries", "get_add_command_for_items", "get_item_examples_from_registries"],
    ...stdio("shadcn", ["shadcn@latest", "mcp"]),
  }),
  m({
    slug: "playwright",
    title: "Playwright MCP",
    summary: "Drive a real browser through the accessibility tree: open pages, click, fill forms and take screenshots.",
    category: "browser",
    tags: ["browser", "testing", "automation"],
    source: community,
    added: "2026-03-01",
    featured: true,
    url: "https://github.com/microsoft/playwright-mcp",
    tools: ["browser_navigate", "browser_click", "browser_type", "browser_snapshot", "browser_take_screenshot"],
    ...stdio("playwright", ["@playwright/mcp@latest"]),
  }),
  m({
    slug: "chrome-devtools",
    title: "Chrome DevTools MCP",
    summary: "Give the agent Chrome DevTools: performance traces, network requests, console messages and screenshots.",
    category: "browser",
    tags: ["chrome", "performance", "debugging"],
    source: community,
    added: "2026-03-01",
    url: "https://github.com/ChromeDevTools/chrome-devtools-mcp",
    tools: ["performance_start_trace", "list_network_requests", "list_console_messages", "take_screenshot"],
    ...stdio("chrome-devtools", ["chrome-devtools-mcp@latest"]),
  }),
  m({
    slug: "context7",
    title: "Context7",
    summary: "Pulls current, version-specific library docs and examples into the prompt so the agent stops using outdated APIs.",
    category: "docs-search",
    tags: ["docs", "libraries", "up-to-date"],
    source: community,
    added: "2026-03-01",
    featured: true,
    url: "https://github.com/upstash/context7",
    tools: ["resolve-library-id", "get-library-docs"],
    ...http("context7", "https://mcp.context7.com/mcp"),
  }),
  m({
    slug: "github",
    title: "GitHub MCP",
    summary: "Issues, pull requests, code search and Actions from your agent. Sign in with GitHub when the client asks.",
    category: "dev-platforms",
    tags: ["github", "issues", "pull-requests"],
    source: community,
    added: "2026-03-01",
    url: "https://github.com/github/github-mcp-server",
    tools: ["search_code", "create_issue", "create_pull_request", "get_file_contents"],
    ...http("github", "https://api.githubcopilot.com/mcp/"),
  }),
  m({
    slug: "vercel",
    title: "Vercel MCP",
    summary: "Deployments, build logs, runtime errors, domains and docs for your Vercel projects.",
    category: "dev-platforms",
    tags: ["deploy", "logs", "hosting"],
    source: community,
    added: "2026-03-01",
    url: "https://vercel.com/docs/mcp/vercel-mcp",
    tools: ["list_deployments", "get_deployment_build_logs", "get_runtime_errors", "search_vercel_documentation"],
    ...http("vercel", "https://mcp.vercel.com"),
  }),
  m({
    slug: "sentry",
    title: "Sentry MCP",
    summary: "Read issues, stack traces and releases so the agent can fix production errors with real context.",
    category: "dev-platforms",
    tags: ["errors", "monitoring"],
    source: community,
    added: "2026-03-01",
    url: "https://docs.sentry.io/product/sentry-mcp/",
    tools: ["search_issues", "get_issue_details", "find_releases"],
    ...http("sentry", "https://mcp.sentry.dev/mcp"),
  }),
  m({
    slug: "neon",
    title: "Neon Postgres MCP",
    summary: "Create branches, run SQL, inspect schemas and plan migrations on Neon serverless Postgres.",
    category: "databases",
    tags: ["postgres", "sql", "migrations"],
    source: community,
    added: "2026-03-01",
    url: "https://neon.com/docs/ai/neon-mcp-server",
    tools: ["run_sql", "create_branch", "describe_table_schema", "prepare_database_migration"],
    ...http("neon", "https://mcp.neon.tech/mcp"),
  }),
  m({
    slug: "supabase",
    title: "Supabase MCP",
    summary: "Manage Supabase projects: tables, SQL, migrations, edge functions and logs.",
    category: "databases",
    tags: ["postgres", "supabase", "backend"],
    source: community,
    added: "2026-03-01",
    url: "https://supabase.com/docs/guides/getting-started/mcp",
    tools: ["execute_sql", "list_tables", "apply_migration", "get_logs"],
    ...http("supabase", "https://mcp.supabase.com/mcp"),
  }),
  m({
    slug: "figma",
    title: "Figma MCP",
    summary: "Brings frames, variables, components and Code Connect mappings from Figma into code generation.",
    category: "design",
    tags: ["figma", "design-tokens", "handoff"],
    source: community,
    added: "2026-03-01",
    featured: true,
    url: "https://help.figma.com/hc/en-us/articles/32132100833559",
    tools: ["get_design_context", "get_variable_defs", "get_screenshot", "get_code_connect_map"],
    ...http("figma", "https://mcp.figma.com/mcp"),
  }),
];

interface PackMcp {
  slug: string;
  title: string;
  summary: string;
  category: string;
  tags: string[];
  featured?: boolean;
  url?: string;
  transport?: "http" | "stdio";
  httpUrl?: string;
  command?: string;
  args?: string[];
  env?: string[];
  tools?: string[];
  origin?: Origin;
}

function packSetup(x: PackMcp) {
  if (x.httpUrl) return http(x.slug, x.httpUrl);
  if (x.command) {
    const args = x.args ?? [];
    const envFlags = (x.env ?? []).map((e) => `-e ${e}=<value>`).join(" ");
    const env = x.env?.length ? { env: Object.fromEntries(x.env.map((e) => [e, "<value>"])) } : {};
    return {
      transport: "stdio" as const,
      claudeCommand: `claude mcp add ${x.slug}${envFlags ? ` ${envFlags}` : ""} -- ${x.command} ${args.join(" ")}`.trim(),
      jsonConfig: JSON.stringify({ mcpServers: { [x.slug]: { command: x.command, args, ...env } } }, null, 2),
    };
  }
  return { transport: x.transport };
}

const CURATED_SLUGS = new Set(CURATED.map((x) => x.slug));

export const MCP_SERVERS: McpResource[] = [
  ...CURATED,
  ...(PACKS.mcp as PackMcp[])
    .filter((x) => !CURATED_SLUGS.has(x.slug))
    .map((x) => ({
      kind: "mcp" as const,
      source: "community" as SourceId,
      slug: x.slug,
      title: x.title,
      summary: x.summary,
      category: x.category,
      tags: x.tags ?? [],
      featured: x.featured,
      added: "2026-12-19",
      url: x.url,
      origin: x.origin,
      tools: x.tools ?? [],
      ...packSetup(x),
    })),
];
