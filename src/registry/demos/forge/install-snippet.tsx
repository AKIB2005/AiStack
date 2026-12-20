/* Copyright (c) 2023 shadcnblocks. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import { useState } from "react";
import { BoxIcon, PackageIcon, TerminalIcon } from "lucide-react";

import {
  Snippet,
  SnippetCopyButton,
  SnippetHeader,
  SnippetTabsContent,
  SnippetTabsList,
  SnippetTabsTrigger,
} from "@/registry/aistack/forge/install-snippet";

const commands = [
  { label: "npm", icon: PackageIcon, code: "npm install date-fns" },
  { label: "pnpm", icon: BoxIcon, code: "pnpm add date-fns" },
  { label: "bun", icon: TerminalIcon, code: "bun add date-fns" },
];

export default function InstallSnippetDemo() {
  const [value, setValue] = useState(commands[0].label);
  const active = commands.find((c) => c.label === value);
  return (
    <Snippet className="w-full max-w-md" onValueChange={setValue} value={value}>
      <SnippetHeader>
        <SnippetTabsList>
          {commands.map((c) => (
            <SnippetTabsTrigger key={c.label} value={c.label}>
              <c.icon size={14} />
              <span>{c.label}</span>
            </SnippetTabsTrigger>
          ))}
        </SnippetTabsList>
        {active && <SnippetCopyButton value={active.code} />}
      </SnippetHeader>
      {commands.map((c) => (
        <SnippetTabsContent key={c.label} value={c.label}>
          {c.code}
        </SnippetTabsContent>
      ))}
    </Snippet>
  );
}
