import { cn } from "@/lib/utils";
import { CopyButton } from "./copy-button";

export function CodeBlock({
  code,
  title,
  className,
  wrap,
  maxHeight,
}: {
  code: string;
  title?: string;
  className?: string;
  wrap?: boolean;
  maxHeight?: number;
}) {
  return (
    <div className={cn("overflow-hidden rounded-xl border border-border bg-surface-2", className)}>
      <div className="flex items-center justify-between border-b border-border px-3 py-1.5">
        <span className="font-mono text-xs text-subtle">{title ?? "shell"}</span>
        <CopyButton value={code} label="Copy" />
      </div>
      <pre
        className={cn(
          "scrollbar-thin overflow-auto p-3 font-mono text-[13px] leading-relaxed text-fg",
          wrap ? "whitespace-pre-wrap break-words" : "whitespace-pre",
        )}
        style={maxHeight ? { maxHeight } : undefined}
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}
