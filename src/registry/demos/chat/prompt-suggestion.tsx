"use client";

import { useState } from "react";
import { PromptSuggestion } from "@/registry/aistack/chat/prompt-suggestion";

const PROMPTS = [
  "How to write a React hook",
  "How to speed up a slow SQL query",
  "How to add dark mode to a web app",
  "How to deploy a Next.js app",
  "How to structure a monorepo",
];

export default function PromptSuggestionDemo() {
  const [query, setQuery] = useState("how to");

  return (
    <div className="w-full max-w-md space-y-3">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search prompts"
        className="h-9 w-full rounded-lg border border-border bg-background px-3 text-sm outline-hidden focus:ring-2 focus:ring-ring/30"
        placeholder="Type to filter..."
      />
      <div className="w-full space-y-1">
        {PROMPTS.filter((p) => p.toLowerCase().includes(query.toLowerCase())).map((prompt) => (
          <PromptSuggestion key={prompt} highlight={query} onClick={() => setQuery(prompt)}>
            {prompt}
          </PromptSuggestion>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 pt-2">
        <PromptSuggestion onClick={() => setQuery("Summarize")}>Summarize</PromptSuggestion>
        <PromptSuggestion onClick={() => setQuery("Translate")}>Translate</PromptSuggestion>
        <PromptSuggestion onClick={() => setQuery("Explain")}>Explain</PromptSuggestion>
      </div>
    </div>
  );
}
