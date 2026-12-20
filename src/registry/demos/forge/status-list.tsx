/* Copyright (c) 2023 shadcnblocks. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import { useState } from "react";

import {
  type DragEndEvent,
  ListGroup,
  ListHeader,
  ListItem,
  ListItems,
  ListProvider,
} from "@/registry/aistack/forge/status-list";

const statuses = [
  { id: "planned", name: "Planned", color: "#6B7280" },
  { id: "progress", name: "In Progress", color: "#F59E0B" },
  { id: "done", name: "Done", color: "#10B981" },
];
const owners = ["AK", "MR", "JS", "LP"];

const initial = [
  { id: "f1", name: "Usage-based billing", status: statuses[0], owner: owners[0] },
  { id: "f2", name: "SSO for teams", status: statuses[0], owner: owners[1] },
  { id: "f3", name: "Streaming tool calls", status: statuses[1], owner: owners[2] },
  { id: "f4", name: "Audit log export", status: statuses[1], owner: owners[3] },
  { id: "f5", name: "Dark mode", status: statuses[2], owner: owners[0] },
  { id: "f6", name: "Webhook retries", status: statuses[2], owner: owners[2] },
];

export default function StatusListDemo() {
  const [features, setFeatures] = useState(initial);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;
    const status = statuses.find((s) => s.name === over.id);
    if (!status) return;
    setFeatures((prev) => prev.map((f) => (f.id === active.id ? { ...f, status } : f)));
  };

  return (
    <div className="w-full max-w-md overflow-hidden rounded-xl border border-border bg-background">
      <ListProvider onDragEnd={handleDragEnd}>
        {statuses.map((status) => (
          <ListGroup id={status.name} key={status.name}>
            <ListHeader color={status.color} name={status.name} />
            <ListItems>
              {features
                .filter((f) => f.status.name === status.name)
                .map((f, index) => (
                  <ListItem id={f.id} index={index} key={f.id} name={f.name} parent={f.status.name}>
                    <div className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: f.status.color }} />
                    <p className="m-0 flex-1 text-sm font-medium">{f.name}</p>
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-muted text-[9px] font-medium text-muted-foreground">
                      {f.owner}
                    </span>
                  </ListItem>
                ))}
            </ListItems>
          </ListGroup>
        ))}
      </ListProvider>
    </div>
  );
}
