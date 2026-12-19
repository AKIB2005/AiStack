"use client";

import { ShieldCheck } from "lucide-react";
import { SystemMessage } from "@/registry/aistack/chat/system-message";

export default function SystemMessageDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <SystemMessage variant="action">Model switched to the faster tier for this conversation.</SystemMessage>
      <SystemMessage
        variant="action"
        fill
        icon={<ShieldCheck className="size-4 h-[1lh]" />}
        cta={{ label: "Review policy", variant: "outline" }}
      >
        This workspace requires human review. A teammate must approve the final answer before it is sent.
      </SystemMessage>
    </div>
  );
}
