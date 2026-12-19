"use client";

import { useState } from "react";
import { AgentStatusBadge, type AgentStatus } from "./aistack/agent-status-badge";
import { ApprovalCard } from "./aistack/approval-card";
import { GradientBorderButton } from "./aistack/gradient-border-button";
import { PromptComposer } from "./aistack/prompt-composer";
import { ShimmerText } from "./aistack/shimmer-text";
import { SpotlightCard } from "./aistack/spotlight-card";
import { StreamingText } from "./aistack/streaming-text";
import { ThinkingDots } from "./aistack/thinking-dots";
import { TokenMeter } from "./aistack/token-meter";
import { ToolCallRow } from "./aistack/tool-call-row";
import { DEMOS_1 } from "./demos-1";
import { DEMOS_2 } from "./demos-2";
import { DEMOS_3 } from "./demos-3";

const ANSWER =
  "Sure. I'll add the Approval Card to the deploy screen, wire Allow and Deny to the existing mutation, and keep the current spacing tokens.";

function StreamingDemo() {
  const [run, setRun] = useState(0);
  return (
    <div className="w-full max-w-md space-y-3">
      <StreamingText key={run} text={ANSWER} className="text-sm" />
      <button onClick={() => setRun((r) => r + 1)} className="rounded-md border border-border px-2 py-1 text-xs text-muted hover:text-fg">
        Replay
      </button>
    </div>
  );
}

function ComposerDemo() {
  const [sent, setSent] = useState<string[]>([]);
  return (
    <div className="w-full max-w-xl space-y-3">
      {sent.map((s, i) => (
        <div key={i} className="ml-auto w-fit max-w-[80%] rounded-2xl bg-fg px-3 py-2 text-sm text-bg">{s}</div>
      ))}
      <PromptComposer onSend={(t) => setSent((s) => [...s.slice(-2), t])} />
    </div>
  );
}

function StatusDemo() {
  const all: AgentStatus[] = ["idle", "running", "waiting", "done", "error"];
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {all.map((s) => (
        <AgentStatusBadge key={s} status={s} />
      ))}
    </div>
  );
}

const OWN_DEMOS: Record<string, () => React.ReactNode> = {
  "thinking-dots": () => (
    <div className="flex flex-col items-center gap-4">
      <ThinkingDots />
      <ThinkingDots label="Reading 12 files" color="#2f6bff" />
    </div>
  ),
  "shimmer-text": () => (
    <div className="flex flex-col items-center gap-2 text-lg">
      <ShimmerText>Searching the web…</ShimmerText>
      <ShimmerText duration={3}>Generating your component</ShimmerText>
    </div>
  ),
  "streaming-text": () => <StreamingDemo />,
  "prompt-composer": () => <ComposerDemo />,
  "token-meter": () => (
    <TokenMeter
      limit={200000}
      segments={[
        { label: "System", tokens: 12000, color: "#a3a3a3" },
        { label: "Tools", tokens: 18000, color: "#8b5cf6" },
        { label: "Files", tokens: 64000, color: "#2f6bff" },
        { label: "Chat", tokens: 41000, color: "#10b981" },
      ]}
    />
  ),
  "tool-call-row": () => (
    <div className="w-full max-w-lg space-y-2">
      <ToolCallRow tool="read_file" summary="src/app/page.tsx" status="done" durationMs={240} args={{ path: "src/app/page.tsx" }} />
      <ToolCallRow tool="search" summary="“approval card” in AiStack" status="done" durationMs={910} args={{ query: "approval card", kind: "components" }} />
      <ToolCallRow tool="bash" summary="pnpm typecheck" status="running" />
    </div>
  ),
  "approval-card": () => (
    <ApprovalCard
      agent="Deploy agent"
      action="Run a database migration on production"
      reason="Adds the nullable column `archived_at` to `projects`. No data is rewritten."
      detail="pnpm db:migrate --env production"
    />
  ),
  "agent-status-badge": () => <StatusDemo />,
  "spotlight-card": () => (
    <SpotlightCard className="max-w-sm">
      <h3 className="font-semibold">Move your pointer here</h3>
      <p className="mt-1 text-sm text-neutral-500">The light follows the pointer through CSS variables, so React never re-renders.</p>
    </SpotlightCard>
  ),
  "gradient-border-button": () => <GradientBorderButton>Get started</GradientBorderButton>,
};

export const PREVIEWS: Record<string, () => React.ReactNode> = { ...DEMOS_1, ...DEMOS_2, ...DEMOS_3, ...OWN_DEMOS };

export function Preview({ id }: { id: string }) {
  const render = PREVIEWS[id];
  return render ? <>{render()}</> : null;
}
