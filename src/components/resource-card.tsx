import Link from "next/link";
import { Radio } from "lucide-react";
import type { CardData } from "@/content/card";
import { cn } from "@/lib/utils";
import { Icon } from "@/lib/icons";
import { CopyButton } from "./copy-button";
import { SourceAvatar, Tag } from "./badges";
import { Thumb } from "./thumb";
import { LivePreview } from "@/components/live-preview";
import { HtmlPreview } from "@/components/html-preview";

const KIND_LABEL = { components: "Component", prompts: "Prompt", skills: "Skill", agents: "Subagent", rules: "Rule", mcp: "MCP" } as const;

const fmtDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

/** dev.to-style post card: author row, big title, summary, tags, actions. */
export function ResourceCard({ item, cover, className }: { item: CardData; cover?: boolean; className?: string }) {
  const href = `/${item.kind}/${item.slug}`;
  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-xl border border-line bg-surface transition hover:border-subtle/60 hover:shadow-[0_1px_0_0_var(--line),0_8px_24px_-12px_rgb(0_0_0/.15)]",
        className,
      )}
    >
      {cover &&
        (item.live ? (
          <div
            className="relative z-10 flex aspect-[3.2/1] items-center justify-center overflow-hidden border-b border-line p-6 [transform:translateZ(0)]"
            style={{ backgroundImage: "radial-gradient(var(--line) 1px, transparent 1px)", backgroundSize: "16px 16px" }}
          >
            {item.html ? <HtmlPreview html={item.html.html} css={item.html.css} /> : <LivePreview id={item.slug} />}
          </div>
        ) : (
          <Thumb seed={item.slug} icon={item.categoryIcon} className="aspect-[3.2/1] border-b border-line" label={item.categoryName} />
        ))}
      <div className="p-4 sm:p-5">
        <div className="flex items-center gap-2 text-xs text-dim">
          <SourceAvatar source={item.source} />
          <div className="leading-tight">
            <div className="font-medium text-fg">{item.sourceName}</div>
            <div className="text-subtle">{fmtDate(item.added)}</div>
          </div>
          <span className="ml-auto inline-flex items-center gap-1 rounded-full border border-line px-2 py-0.5 text-[11px] font-medium">
            <Icon name={item.categoryIcon} className="size-3" />
            {item.categoryName}
          </span>
        </div>

        <h3 className="mt-3 text-lg font-bold leading-snug tracking-tight sm:text-xl">
          <Link href={href} className="after:absolute after:inset-0 hover:text-brand">
            {item.title}
          </Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-dim">{item.summary}</p>

        <div className="mt-2 flex flex-wrap gap-0.5">
          {item.tags.map((t) => (
            <Tag key={t} tag={t} />
          ))}
        </div>

        <div className="relative z-10 mt-3 flex items-center gap-2 text-xs text-dim">
          <span className="rounded-md bg-surface-2 px-2 py-1 font-medium">{KIND_LABEL[item.kind]}</span>
          {item.live && (
            <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/10 px-2 py-1 font-medium text-emerald-700 dark:text-emerald-400">
              <Radio className="size-3" /> Live preview
            </span>
          )}
          <CopyButton value={item.action.value} src={item.action.src} label={item.kind === "prompts" ? "Copy prompt" : item.isHtml ? "Copy code" : item.kind === "mcp" && !item.action.value?.startsWith("claude") ? "Copy link" : "Copy install"} className="ml-auto" />
        </div>
      </div>
    </article>
  );
}
