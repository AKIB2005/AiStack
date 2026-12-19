import { z } from "zod";
import {
  ALL,
  KINDS,
  getKind,
  getResource,
  primaryAction,
  search,
  withSite,
  type Kind,
  type Resource,
} from "@/content";
import { SITE } from "@/lib/utils";

/**
 * A small MCP server (Streamable HTTP, JSON responses, no sessions) over the
 * AiStack catalog. Agents can search, browse categories, read a resource and
 * get the exact install command or prompt text.
 */

export const PROTOCOL_VERSION = "2025-06-18";

const kindEnum = z.enum(["components", "prompts", "skills", "agents", "rules", "mcp"]);

const TOOLS = [
  {
    name: "search",
    description:
      "Search AiStack for UI components, copy-ready prompts, Claude skills, subagents, agent rules (CLAUDE.md/AGENTS.md/Cursor) and MCP servers. Returns slug, kind, category and a one-line summary for each match.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Words to match, e.g. 'approval card' or 'animated background'." },
        kind: { type: "string", enum: kindEnum.options, description: "Optional: limit to one kind." },
        limit: { type: "number", description: "Max results (default 10, max 50)." },
      },
      required: ["query"],
    },
    schema: z.object({ query: z.string().min(1), kind: kindEnum.optional(), limit: z.number().int().min(1).max(50).optional() }),
  },
  {
    name: "list_categories",
    description: "List every kind of resource on AiStack and its categories, with item counts.",
    inputSchema: { type: "object", properties: { kind: { type: "string", enum: kindEnum.options } } },
    schema: z.object({ kind: kindEnum.optional() }),
  },
  {
    name: "list_resources",
    description: "List resources of one kind, optionally in one category (use list_categories for ids).",
    inputSchema: {
      type: "object",
      properties: { kind: { type: "string", enum: kindEnum.options }, category: { type: "string" } },
      required: ["kind"],
    },
    schema: z.object({ kind: kindEnum, category: z.string().optional() }),
  },
  {
    name: "get_resource",
    description: "Full details for one resource: summary, tags, source, license, install command or prompt text.",
    inputSchema: {
      type: "object",
      properties: { kind: { type: "string", enum: kindEnum.options }, slug: { type: "string" } },
      required: ["kind", "slug"],
    },
    schema: z.object({ kind: kindEnum, slug: z.string() }),
  },
  {
    name: "get_install_command",
    description: "The exact shell command that installs a component, skill, subagent or rules file, or adds an MCP server to Claude Code.",
    inputSchema: {
      type: "object",
      properties: { kind: { type: "string", enum: ["components", "skills", "agents", "rules", "mcp"] }, slug: { type: "string" } },
      required: ["kind", "slug"],
    },
    schema: z.object({ kind: z.enum(["components", "skills", "agents", "rules", "mcp"]), slug: z.string() }),
  },
  {
    name: "get_prompt",
    description: "The full text of a copy-ready prompt, with its {{placeholders}} listed.",
    inputSchema: { type: "object", properties: { slug: { type: "string" } }, required: ["slug"] },
    schema: z.object({ slug: z.string() }),
  },
] as const;

const brief = (r: Resource) => ({
  kind: r.kind,
  slug: r.slug,
  title: r.title,
  category: r.category,
  source: r.source,
  summary: r.summary,
  url: `${SITE.url}/${r.kind}/${r.slug}`,
});

function detail(r: Resource) {
  const base = { ...brief(r), tags: r.tags, upstream: r.url };
  switch (r.kind) {
    case "components":
      return r.html != null
        ? { ...base, html: r.html, css: r.cssCode, styling: "html+css" }
        : { ...base, install: withSite(r.install), alternatives: r.altInstalls, styling: r.styling };
    case "prompts":
      return { ...base, prompt: r.prompt, variables: r.variables, worksWith: r.worksWith };
    case "skills":
      return {
        ...base,
        install: withSite(r.install),
        author: r.author,
        skillMd: r.skillMd ? withSite(r.skillMd) : undefined,
        files: r.files?.map((f) => ({ path: f.path, url: `${SITE.url}/raw/skills/${r.slug}/${f.path}` })),
      };
    case "agents":
      return { ...base, file: `.claude/agents/${r.slug}.md`, content: r.content, tools: r.tools, model: r.model };
    case "rules":
      return { ...base, filename: r.filename, content: r.content };
    case "mcp":
      return {
        ...base,
        claudeCommand: r.claudeCommand ? withSite(r.claudeCommand) : undefined,
        jsonConfig: r.jsonConfig ? JSON.parse(withSite(r.jsonConfig)) : undefined,
        setup: r.claudeCommand ? undefined : r.url,
        tools: r.tools,
      };
  }
}

function must(kind: Kind, slug: string): Resource {
  const r = getResource(kind, slug);
  if (!r) throw new ToolError(`No ${kind} item with slug "${slug}". Use search to find the right slug.`);
  return r;
}

class ToolError extends Error {}

function callTool(name: string, args: unknown): unknown {
  const tool = TOOLS.find((t) => t.name === name);
  if (!tool) throw new ToolError(`Unknown tool: ${name}`);
  const parsed = tool.schema.safeParse(args ?? {});
  if (!parsed.success) throw new ToolError(`Invalid arguments: ${parsed.error.message}`);
  const a: unknown = parsed.data;

  switch (name) {
    case "search": {
      const { query, kind, limit } = a as { query: string; kind?: Kind; limit?: number };
      return search(query, kind, limit ?? 10).map(brief);
    }
    case "list_categories": {
      const { kind } = a as { kind?: Kind };
      return KINDS.filter((k) => !kind || k.id === kind).map((k) => ({
        kind: k.id,
        name: k.name,
        categories: k.categories.map((c) => ({
          id: c.id,
          name: c.name,
          description: c.description,
          count: ALL.filter((r) => r.kind === k.id && r.category === c.id).length,
        })),
      }));
    }
    case "list_resources": {
      const { kind, category } = a as { kind: Kind; category?: string };
      if (category && !getKind(kind)?.categories.some((c) => c.id === category))
        throw new ToolError(`Unknown category "${category}" for ${kind}. Use list_categories.`);
      return ALL.filter((r) => r.kind === kind && (!category || r.category === category)).map(brief);
    }
    case "get_resource": {
      const { kind, slug } = a as { kind: Kind; slug: string };
      return detail(must(kind, slug));
    }
    case "get_install_command": {
      const { kind, slug } = a as { kind: Kind; slug: string };
      return { command: primaryAction(must(kind, slug)).value };
    }
    case "get_prompt": {
      const r = must("prompts", (a as { slug: string }).slug);
      return r.kind === "prompts" ? { title: r.title, prompt: r.prompt, variables: r.variables } : null;
    }
  }
  return null;
}

type JsonRpcRequest = { jsonrpc: "2.0"; id?: string | number | null; method: string; params?: Record<string, unknown> };

/** Handles one JSON-RPC message. Returns null for notifications. */
export function handleMessage(msg: JsonRpcRequest): object | null {
  const id = msg.id ?? null;
  const ok = (result: unknown) => ({ jsonrpc: "2.0", id, result });
  const fail = (code: number, message: string) => ({ jsonrpc: "2.0", id, error: { code, message } });

  if (msg.id === undefined) return null; // notification, e.g. notifications/initialized

  switch (msg.method) {
    case "initialize":
      return ok({
        protocolVersion: PROTOCOL_VERSION,
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: "aistack", version: "0.1.0" },
        instructions:
          "AiStack is a catalog of UI components, prompts, Claude skills, subagents, agent rules and MCP servers for AI agents. Start with search; call get_resource before installing so you use the exact command. Respect each item's license (see source).",
      });
    case "ping":
      return ok({});
    case "tools/list":
      return ok({ tools: TOOLS.map(({ name, description, inputSchema }) => ({ name, description, inputSchema })) });
    case "tools/call": {
      const name = String(msg.params?.name ?? "");
      try {
        const data = callTool(name, msg.params?.arguments);
        return ok({ content: [{ type: "text", text: JSON.stringify(data, null, 2) }], structuredContent: { result: data } });
      } catch (e) {
        if (e instanceof ToolError) return ok({ content: [{ type: "text", text: e.message }], isError: true });
        return fail(-32603, "Internal error");
      }
    }
    default:
      return fail(-32601, `Method not found: ${msg.method}`);
  }
}
