"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import { KINDS, getKind } from "@/content/taxonomy";
import type { Kind } from "@/content/types";
import { cn } from "@/lib/utils";
import { saveCustom, type CustomInput } from "../actions";
import { Btn, Field, Select, TextArea, TextInput, Toggle } from "../_components/fields";
import { Panel } from "../_components/ui";
import { parseTags } from "./edit-details";
import { report } from "./resource-table";

export interface FormValues {
  kind: Kind;
  slug: string;
  title: string;
  summary: string;
  category: string;
  tags: string[];
  featured: boolean;
  published: boolean;
  data: Record<string, unknown>;
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);

const KIND_HELP: Record<Kind, string> = {
  components: "HTML + CSS element, shown in a live preview and copied as markup. React components ship through the repo's registry.",
  prompts: "A prompt people copy. Use {{name}} for blanks they fill in.",
  skills: "A Claude skill installed as .claude/skills/<slug>/SKILL.md.",
  agents: "A Claude Code subagent installed as .claude/agents/<slug>.md.",
  rules: "Project rules like AGENTS.md, CLAUDE.md or .cursorrules.",
  templates: "Website templates are added through the repo, with their HTML and design export.",
};

function templates(kind: Kind, slug: string, title: string, summary: string): Record<string, string> {
  const name = slug || "my-item";
  switch (kind) {
    case "skills":
      return { skillMd: `---\nname: ${name}\ndescription: ${summary || "What this skill does and when Claude should use it."}\n---\n\n# ${title || "Skill title"}\n\n## When to use\n\n- ...\n\n## Steps\n\n1. ...\n` };
    case "agents":
      return { content: `---\nname: ${name}\ndescription: ${summary || "When to delegate to this agent."}\ntools: Read, Grep, Glob\n---\n\nYou are ${title || "a specialist"}. ...\n` };
    case "rules":
      return { content: `# ${title || "Project rules"}\n\n## Code style\n\n- ...\n\n## Testing\n\n- ...\n` };
    case "prompts":
      return { prompt: `You are helping with {{task}}.\n\n1. ...\n2. ...\n` };
    case "templates":
      return {};
    case "components":
      return { html: `<button class="btn">Click me</button>`, cssCode: `.btn {\n  padding: 0.75rem 1.5rem;\n  border: 0;\n  border-radius: 0.75rem;\n  background: linear-gradient(135deg, #3b82f6, #7c3aed);\n  color: white;\n  font-weight: 600;\n  cursor: pointer;\n}` };
  }
}

const listText = (v: unknown) => (Array.isArray(v) ? v.join(", ") : "");
const text = (v: unknown) => (typeof v === "string" ? v : "");

export function ResourceForm({ mode, initial }: { mode: "create" | "update"; initial: FormValues }) {
  const router = useRouter();
  const [v, setV] = useState(initial);
  const [tags, setTags] = useState(initial.tags.join(", "));
  const [slugTouched, setSlugTouched] = useState(mode === "update");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [pending, start] = useTransition();
  const kind = getKind(v.kind)!;
  const set = (patch: Partial<FormValues>) => setV((s) => ({ ...s, ...patch }));
  const setData = (k: string, value: unknown) => setV((s) => ({ ...s, data: { ...s.data, [k]: value } }));

  const variables = useMemo(() => [...new Set([...text(v.data.prompt).matchAll(/\{\{\s*([\w-]+)\s*\}\}/g)].map((m) => m[1]))], [v.data.prompt]);
  const preview = useMemo(
    () =>
      `<!doctype html><html><head><meta charset="utf-8"><style>html,body{height:100%;margin:0}body{display:flex;align-items:center;justify-content:center;font-family:ui-sans-serif,system-ui,sans-serif;background:${theme === "dark" ? "#151517" : "#fff"};color:${theme === "dark" ? "#f4f4f5" : "#1c1917"}}${text(v.data.cssCode)}</style></head><body>${text(v.data.html)}</body></html>`,
    [v.data.html, v.data.cssCode, theme],
  );
  const hasBody = Object.values(v.data).some((x) => typeof x === "string" && x.trim());

  const submit = (published: boolean) =>
    start(async () => {
      const payload: CustomInput = {
        ...v,
        published,
        tags: parseTags(tags),
        data: {
          ...v.data,
          worksWith: Array.isArray(v.data.worksWith) ? (v.data.worksWith as string[]) : undefined,
          tools: Array.isArray(v.data.tools) ? (v.data.tools as string[]) : undefined,
        } as CustomInput["data"],
      };
      const ok = report(await saveCustom(payload, mode));
      if (!ok) return;
      if (mode === "create") router.push(`/admin/resources/${v.kind}/${v.slug}`);
      else router.refresh();
    });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submit(v.published);
      }}
      className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]"
    >
      <div className="space-y-6">
        <Panel title="Details">
          <div className="space-y-4 p-5">
            {mode === "create" && (
              <Field label="Kind" hint={KIND_HELP[v.kind]}>
                <div className="flex flex-wrap gap-1.5">
                  {KINDS.filter((k) => k.id !== "templates").map((k) => (
                    <button
                      key={k.id}
                      type="button"
                      onClick={() => set({ kind: k.id, category: k.categories[0].id, data: {} })}
                      className={cn(
                        "h-8 rounded-full border px-3 text-sm font-medium",
                        v.kind === k.id ? "border-brand bg-brand-soft text-brand" : "border-line text-dim hover:text-fg",
                      )}
                    >
                      {k.id === "components" ? "HTML/CSS element" : k.singular}
                    </button>
                  ))}
                </div>
              </Field>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Title">
                <TextInput
                  value={v.title}
                  required
                  minLength={2}
                  maxLength={120}
                  onChange={(e) => set({ title: e.target.value, ...(slugTouched ? {} : { slug: slugify(e.target.value) }) })}
                />
              </Field>
              <Field label="Slug" hint={mode === "create" ? `URL: /${v.kind}/${v.slug || "…"}` : "The slug can't change after creation."}>
                <TextInput
                  value={v.slug}
                  required
                  disabled={mode === "update"}
                  pattern="[a-z0-9]+(-[a-z0-9]+)*"
                  onChange={(e) => {
                    setSlugTouched(true);
                    set({ slug: slugify(e.target.value) });
                  }}
                  className="font-mono"
                />
              </Field>
            </div>
            <Field label="Summary" hint="One or two sentences for cards, search and link previews.">
              <TextArea value={v.summary} required minLength={10} maxLength={400} onChange={(e) => set({ summary: e.target.value })} className="min-h-20 font-sans text-sm" />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Category">
                <Select value={v.category} onChange={(e) => set({ category: e.target.value })}>
                  {kind.categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Tags" hint="Comma separated, up to 12.">
                <TextInput value={tags} onChange={(e) => setTags(e.target.value)} placeholder="react, forms, ai" />
              </Field>
            </div>
          </div>
        </Panel>

        <Panel
          title="Content"
          description={KIND_HELP[v.kind]}
          action={
            !hasBody && (
              <Btn variant="ghost" className="h-7 px-2 text-xs" onClick={() => set({ data: { ...v.data, ...templates(v.kind, v.slug, v.title, v.summary) } })}>
                Start from a template
              </Btn>
            )
          }
        >
          <div className="space-y-4 p-5">
            {v.kind === "components" && (
              <>
                <Field label="HTML" hint="No scripts. Images and fonts from other sites are not allowed.">
                  <TextArea value={text(v.data.html)} onChange={(e) => setData("html", e.target.value)} className="min-h-40" spellCheck={false} />
                </Field>
                <Field label="CSS">
                  <TextArea value={text(v.data.cssCode)} onChange={(e) => setData("cssCode", e.target.value)} className="min-h-56" spellCheck={false} />
                </Field>
              </>
            )}
            {v.kind === "prompts" && (
              <>
                <Field label="Prompt" hint={variables.length ? `Blanks: ${variables.map((x) => `{{${x}}}`).join(", ")}` : "Use {{name}} for blanks people fill in."}>
                  <TextArea value={text(v.data.prompt)} onChange={(e) => setData("prompt", e.target.value)} className="min-h-72" />
                </Field>
                <Field label="Works with" hint="Comma separated, e.g. Claude, ChatGPT, Cursor.">
                  <TextInput value={listText(v.data.worksWith)} onChange={(e) => setData("worksWith", parseTagsKeepCase(e.target.value))} />
                </Field>
              </>
            )}
            {v.kind === "skills" && (
              <Field label="SKILL.md" hint="Frontmatter needs name and description.">
                <TextArea value={text(v.data.skillMd)} onChange={(e) => setData("skillMd", e.target.value)} className="min-h-96" spellCheck={false} />
              </Field>
            )}
            {v.kind === "agents" && (
              <>
                <Field label="Agent file" hint="YAML frontmatter (name, description, tools) followed by the system prompt.">
                  <TextArea value={text(v.data.content)} onChange={(e) => setData("content", e.target.value)} className="min-h-96" spellCheck={false} />
                </Field>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Tools" hint="Comma separated, e.g. Read, Grep, Bash.">
                    <TextInput value={listText(v.data.tools)} onChange={(e) => setData("tools", parseTagsKeepCase(e.target.value))} />
                  </Field>
                  <Field label="Model" hint="Optional: sonnet, opus, haiku or inherit.">
                    <TextInput value={text(v.data.model)} onChange={(e) => setData("model", e.target.value)} />
                  </Field>
                </div>
              </>
            )}
            {v.kind === "rules" && (
              <>
                <Field label="File name" hint="Where it goes in a project.">
                  <TextInput value={text(v.data.filename) || ""} placeholder="AGENTS.md" onChange={(e) => setData("filename", e.target.value)} list="rule-files" />
                  <datalist id="rule-files">
                    {["AGENTS.md", "CLAUDE.md", ".cursorrules", ".github/copilot-instructions.md", ".windsurfrules"].map((f) => (
                      <option key={f} value={f} />
                    ))}
                  </datalist>
                </Field>
                <Field label="Rules">
                  <TextArea value={text(v.data.content)} onChange={(e) => setData("content", e.target.value)} className="min-h-96" spellCheck={false} />
                </Field>
              </>
            )}
          </div>
        </Panel>
      </div>

      <div className="space-y-6">
        <Panel title="Publish">
          <div className="space-y-4 p-5">
            <Toggle checked={v.featured} onChange={(featured) => set({ featured })} label="Featured" hint="Shown first in listings and on the home feed." />
            <div className="flex flex-col gap-2 pt-1">
              <Btn variant="primary" disabled={pending} onClick={() => submit(true)}>
                {pending ? "Saving…" : mode === "create" ? "Publish" : v.published ? "Save and keep live" : "Save and publish"}
              </Btn>
              <Btn disabled={pending} onClick={() => submit(false)}>
                {mode === "update" && v.published ? "Unpublish (move to drafts)" : "Save as draft"}
              </Btn>
            </div>
            <p className="text-xs text-dim">Drafts are only visible here. Published items appear on the site, in search and in the MCP server right away.</p>
          </div>
        </Panel>
        {v.kind === "components" && (
          <Panel
            title="Preview"
            action={
              <div className="flex rounded-lg border border-line p-0.5 text-xs">
                {(["light", "dark"] as const).map((t) => (
                  <button key={t} type="button" onClick={() => setTheme(t)} className={cn("rounded-md px-2 py-0.5 capitalize", theme === t ? "bg-surface-2 font-semibold" : "text-dim")}>
                    {t}
                  </button>
                ))}
              </div>
            }
          >
            <iframe title="Element preview" sandbox="" srcDoc={preview} className="h-72 w-full rounded-b-xl" />
          </Panel>
        )}
      </div>
    </form>
  );
}

function parseTagsKeepCase(s: string) {
  return [...new Set(s.split(",").map((t) => t.trim()).filter(Boolean))].slice(0, 30);
}
