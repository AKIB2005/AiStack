"use client";

import { useState } from "react";

/**
 * ApprovalCard: a human-in-the-loop gate. The agent says what it wants to do
 * and why; the person allows it once, always, or denies it.
 */
export type ApprovalDecision = "once" | "always" | "deny";

export interface ApprovalCardProps {
  agent: string;
  action: string;
  reason: string;
  /** e.g. the command or URL the agent wants to run. */
  detail?: string;
  onDecide?: (decision: ApprovalDecision) => void;
  className?: string;
}

export function ApprovalCard({ agent, action, reason, detail, onDecide, className = "" }: ApprovalCardProps) {
  const [decision, setDecision] = useState<ApprovalDecision | null>(null);
  const decide = (d: ApprovalDecision) => {
    setDecision(d);
    onDecide?.(d);
  };

  return (
    <div className={`w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 ${className}`}>
      <div className="mb-3 flex items-center gap-2 text-xs font-medium text-amber-700 dark:text-amber-400">
        <span className="size-2 rounded-full bg-amber-500" /> {agent} needs your approval
      </div>
      <p className="font-medium text-neutral-900 dark:text-neutral-100">{action}</p>
      <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">{reason}</p>
      {detail && (
        <code className="mt-3 block overflow-x-auto rounded-lg bg-neutral-100 px-3 py-2 font-mono text-xs text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
          {detail}
        </code>
      )}
      {decision ? (
        <p className="mt-4 text-sm text-neutral-600 dark:text-neutral-300" role="status">
          {decision === "deny" ? "Denied. The agent will look for another way." : decision === "always" ? "Allowed for this session." : "Allowed once."}
        </p>
      ) : (
        <div className="mt-4 flex flex-wrap gap-2">
          <button onClick={() => decide("once")} className="rounded-lg bg-neutral-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200">
            Allow once
          </button>
          <button onClick={() => decide("always")} className="rounded-lg border border-neutral-300 px-3 py-1.5 text-sm font-medium text-neutral-800 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800">
            Always allow
          </button>
          <button onClick={() => decide("deny")} className="ml-auto rounded-lg px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10">
            Deny
          </button>
        </div>
      )}
    </div>
  );
}

export default ApprovalCard;
