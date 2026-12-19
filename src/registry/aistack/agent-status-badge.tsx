/**
 * AgentStatusBadge: one pill for an agent's state, with a live dot while it works.
 */
export type AgentStatus = "idle" | "running" | "waiting" | "done" | "error";

const STYLES: Record<AgentStatus, { label: string; dot: string; pill: string }> = {
  idle: { label: "Idle", dot: "bg-neutral-400", pill: "bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300" },
  running: { label: "Running", dot: "bg-blue-500", pill: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300" },
  waiting: { label: "Needs you", dot: "bg-amber-500", pill: "bg-amber-50 text-amber-800 dark:bg-amber-500/10 dark:text-amber-300" },
  done: { label: "Done", dot: "bg-emerald-500", pill: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" },
  error: { label: "Failed", dot: "bg-red-500", pill: "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300" },
};

export interface AgentStatusBadgeProps {
  status: AgentStatus;
  /** Overrides the default label. */
  label?: string;
  className?: string;
}

export function AgentStatusBadge({ status, label, className = "" }: AgentStatusBadgeProps) {
  const s = STYLES[status];
  const live = status === "running" || status === "waiting";
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${s.pill} ${className}`}>
      <span className="relative flex size-2">
        {live && <span className={`absolute inline-flex size-full animate-ping rounded-full opacity-60 motion-reduce:animate-none ${s.dot}`} />}
        <span className={`relative inline-flex size-2 rounded-full ${s.dot}`} />
      </span>
      {label ?? s.label}
    </span>
  );
}

export default AgentStatusBadge;
