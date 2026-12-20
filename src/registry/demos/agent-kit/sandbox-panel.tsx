"use client";

import {
  Sandbox,
  SandboxContent,
  SandboxHeader,
  SandboxTabContent,
  SandboxTabs,
  SandboxTabsBar,
  SandboxTabsList,
  SandboxTabsTrigger,
} from "@/registry/aistack/agent-kit/sandbox-panel";
import { Button } from "@/components/ui/button";
import type { ToolUIPart } from "ai";
import { useState } from "react";

const code = `import math

def primes(limit):
    sieve = [True] * (limit + 1)
    sieve[0] = sieve[1] = False
    for i in range(2, int(math.sqrt(limit)) + 1):
        if sieve[i]:
            for j in range(i * i, limit + 1, i):
                sieve[j] = False
    return [i for i, ok in enumerate(sieve) if ok]

print(primes(50))`;

const outputs: Partial<Record<ToolUIPart["state"], string>> = {
  "output-available": "[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]",
  "output-error": `Traceback (most recent call last):
  File "primes.py", line 12, in <module>
    print(primes("50"))
TypeError: can only concatenate str (not "int") to str`,
};

const states: { label: string; value: ToolUIPart["state"] }[] = [
  { label: "Streaming", value: "input-streaming" },
  { label: "Running", value: "input-available" },
  { label: "Done", value: "output-available" },
  { label: "Error", value: "output-error" },
];

export default function SandboxPanelDemo() {
  const [state, setState] = useState<ToolUIPart["state"]>("output-available");

  return (
    <div className="w-full max-w-lg space-y-3">
      <div className="flex flex-wrap gap-2">
        {states.map((s) => (
          <Button
            key={s.value}
            onClick={() => setState(s.value)}
            size="sm"
            variant={state === s.value ? "default" : "outline"}
          >
            {s.label}
          </Button>
        ))}
      </div>
      <Sandbox>
        <SandboxHeader state={state} title="primes.py" />
        <SandboxContent>
          <SandboxTabs defaultValue="code">
            <SandboxTabsBar>
              <SandboxTabsList>
                <SandboxTabsTrigger value="code">Code</SandboxTabsTrigger>
                <SandboxTabsTrigger value="output">Output</SandboxTabsTrigger>
              </SandboxTabsList>
            </SandboxTabsBar>
            <SandboxTabContent value="code">
              <pre className="max-h-52 overflow-auto p-4 font-mono text-xs leading-relaxed">
                <code>{state === "input-streaming" ? "# Writing code..." : code}</code>
              </pre>
            </SandboxTabContent>
            <SandboxTabContent value="output">
              <pre
                className={`max-h-52 overflow-auto whitespace-pre-wrap p-4 font-mono text-xs leading-relaxed ${
                  state === "output-error" ? "text-red-600 dark:text-red-400" : ""
                }`}
              >
                {outputs[state] ?? "Waiting for the run to finish..."}
              </pre>
            </SandboxTabContent>
          </SandboxTabs>
        </SandboxContent>
      </Sandbox>
    </div>
  );
}
