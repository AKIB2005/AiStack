"use client";

import { Tool } from "@/registry/aistack/chat/tool-invocation";

export default function ToolInvocationDemo() {
  return (
    <div className="flex w-full flex-col items-center gap-2">
      <Tool
        className="w-full max-w-md"
        toolPart={{ type: "file_search", state: "input-streaming", input: { pattern: "*.tsx", directory: "/components" } }}
      />
      <Tool
        className="w-full max-w-md"
        defaultOpen
        toolPart={{
          type: "database_query",
          state: "output-available",
          input: { table: "users", limit: 10 },
          output: { count: 42, data: [{ id: 1, name: "Ada Park" }, { id: 2, name: "Leo Grant" }] },
        }}
      />
      <Tool
        className="w-full max-w-md"
        toolPart={{
          type: "email_send",
          state: "output-error",
          output: { to: "team@example.com", subject: "Weekly report" },
          errorText: "Failed to connect to SMTP server",
        }}
      />
    </div>
  );
}
