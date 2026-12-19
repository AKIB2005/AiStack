import { Marked } from "marked";

const escapeHtml = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Raw HTML in the docs (e.g. "a <label> tied to it") is shown as text, never parsed as markup. */
const md = new Marked({ gfm: true, renderer: { html: ({ text }) => escapeHtml(text) } });
import { cn } from "@/lib/utils";

/** Renders our own trusted markdown (component docs) with site typography. */
export function Markdown({ source, className }: { source: string; className?: string }) {
  const html = md.parse(source, { async: false });
  return (
    <div
      className={cn(
        "text-[15px] leading-relaxed text-fg",
        "[&_h2]:mt-8 [&_h2]:text-lg [&_h2]:font-bold [&_h3]:mt-7 [&_h3]:mb-2 [&_h3]:text-base [&_h3]:font-bold first:[&_h3]:mt-0",
        "[&_p]:my-2 [&_p]:text-muted [&_ul]:my-2 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5 [&_li]:text-muted [&_li]:marker:text-subtle",
        "[&_code]:rounded [&_code]:bg-surface-2 [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[13px] [&_code]:text-fg",
        "[&_pre]:my-3 [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:border [&_pre]:border-border [&_pre]:bg-surface-2 [&_pre]:p-3 [&_pre_code]:bg-transparent [&_pre_code]:p-0",
        "[&_table]:my-3 [&_table]:w-full [&_table]:border-collapse [&_table]:text-sm [&_th]:border-b [&_th]:border-border [&_th]:px-2 [&_th]:py-1.5 [&_th]:text-left [&_th]:font-semibold",
        "[&_td]:border-b [&_td]:border-border [&_td]:px-2 [&_td]:py-1.5 [&_td]:align-top [&_td]:text-muted",
        "[&_a]:text-accent [&_a]:underline",
        className,
      )}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
