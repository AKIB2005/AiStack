/* Copyright (c) 2023 shadcnblocks. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import { Status, StatusIndicator, StatusLabel } from "@/registry/aistack/forge/status-indicator";

const services = [
  { name: "API", status: "online" as const },
  { name: "Dashboard", status: "online" as const },
  { name: "Webhooks", status: "degraded" as const },
  { name: "Search index", status: "maintenance" as const },
  { name: "Legacy export", status: "offline" as const },
];

export default function StatusIndicatorDemo() {
  return (
    <div className="w-full max-w-sm divide-y divide-border rounded-xl border border-border bg-background">
      {services.map((s) => (
        <div key={s.name} className="flex items-center justify-between px-4 py-3">
          <span className="text-sm font-medium text-foreground">{s.name}</span>
          <Status status={s.status}>
            <StatusIndicator />
            <StatusLabel />
          </Status>
        </div>
      ))}
    </div>
  );
}
